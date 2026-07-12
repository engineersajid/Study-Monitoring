import React, { useState, useRef, useEffect } from "react";
import { ChatMessage, Language } from "../types";
import {
  Send,
  Sparkles,
  Paperclip,
  Trash2,
  User,
  X,
  FileImage,
  MessageCircle,
  Menu,
  Plus,
  History,
  MessageSquare,
  Activity,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface SenseiVisionAIProps {
  translations: any;
  language: Language;
}

interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: string;
}

export const SenseiVisionAI: React.FC<SenseiVisionAIProps> = ({
  translations,
  language,
}) => {
  // Session States
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string>("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  // UI States
  const [showSidebar, setShowSidebar] = useState<boolean>(true);
  const [input, setInput] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Welcome message helper
  const getWelcomeMessage = (lang: Language): string => {
    return lang === "ja"
      ? "ようこそ、Boss。私はあなたの「Sensei（先生）」です。IELTS、Flutter開発、修士論文の指導、そして何よりPLID対策の脊椎ケア規律を徹底指導します。何か気になることはありますか？手書きノートやコード画面の画像ログを送信すれば、即座に添削（Audit）します。Ganbatte kudasai!"
      : lang === "bn"
      ? "স্বাগতম, বস। আমি আপনার 'সেনসেই' (শিক্ষক)। আমি আপনাকে আইইএলটিএস, ফ্লাটার কোডিং, থিসিস এবং সবচেয়ে গুরুত্বপূর্ণভাবে পিএলআইডি মেরুদণ্ড সুরক্ষায় কঠোরভাবে গাইড করতে এখানে আছি। আপনার কি কোনো প্রশ্ন আছে? হাতের লেখা নোট বা কোডের স্ক্রিনশট ইমেজ লগ হিসেবে পাঠালে আমি তাৎক্ষণিক নিরীক্ষা করব। গাম্বাত্তে কুদাসাই!"
      : "Welcome, Boss. I am your 'Sensei'. I am here to strictly yet caringly guide you through IELTS self-study, Flutter coding, dissertation research, and above all, your PLID spine-health routine. Do you have an objective for me today? Drop any image of your handwriting practice or code layouts for an instant visual audit. Ganbatte kudasai!";
  };

  // 1. Initial State Loading from LocalStorage on mount
  useEffect(() => {
    const savedSessionsStr = localStorage.getItem("sensei_chat_sessions");
    const savedActiveId = localStorage.getItem("sensei_current_session_id");

    let loadedSessions: ChatSession[] = [];
    if (savedSessionsStr) {
      try {
        loadedSessions = JSON.parse(savedSessionsStr);
      } catch (e) {
        console.warn("Failed to parse saved sessions:", e);
      }
    }

    if (!Array.isArray(loadedSessions)) {
      loadedSessions = [];
    }

    if (loadedSessions.length === 0) {
      // Create first default session
      const defaultId = `session-${Date.now()}`;
      const defaultSession: ChatSession = {
        id: defaultId,
        title: language === "bn" ? "নতুন চ্যাট" : language === "ja" ? "新規チャット" : "New Chat",
        messages: [
          {
            id: `init-${Date.now()}`,
            role: "assistant",
            content: getWelcomeMessage(language),
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          },
        ],
        createdAt: new Date().toLocaleDateString(),
      };
      setSessions([defaultSession]);
      setCurrentSessionId(defaultId);
      setMessages(defaultSession.messages);
      localStorage.setItem("sensei_chat_sessions", JSON.stringify([defaultSession]));
      localStorage.setItem("sensei_current_session_id", defaultId);
    } else {
      setSessions(loadedSessions);
      const activeSession = loadedSessions.find((s) => s.id === savedActiveId) || loadedSessions[0];
      setCurrentSessionId(activeSession.id);
      setMessages(activeSession.messages);
    }
  }, [language]);

  // 2. Synchronize Active Session Messages with localStorage sessions list
  useEffect(() => {
    if (!currentSessionId || sessions.length === 0) return;

    // Check if messages actually changed to avoid infinite loop
    const activeSession = sessions.find((s) => s.id === currentSessionId);
    if (activeSession && JSON.stringify(activeSession.messages) === JSON.stringify(messages)) {
      return;
    }

    setSessions((prevSessions) => {
      const updated = prevSessions.map((s) => {
        if (s.id === currentSessionId) {
          return { ...s, messages };
        }
        return s;
      });
      localStorage.setItem("sensei_chat_sessions", JSON.stringify(updated));
      return updated;
    });
  }, [messages, currentSessionId]);

  // 3. Save Active Session ID to localStorage
  useEffect(() => {
    if (currentSessionId) {
      localStorage.setItem("sensei_current_session_id", currentSessionId);
    }
  }, [currentSessionId]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.type.startsWith("image/")) {
        setSelectedFile(file);
        const reader = new FileReader();
        reader.onload = () => {
          setImagePreview(reader.result as string);
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Start a fresh chat session
  const startNewChat = () => {
    const newId = `session-${Date.now()}`;
    const newSession: ChatSession = {
      id: newId,
      title: language === "bn" ? "নতুন চ্যাট" : language === "ja" ? "新規チャット" : "New Chat",
      messages: [
        {
          id: `init-${Date.now()}`,
          role: "assistant",
          content: getWelcomeMessage(language),
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ],
      createdAt: new Date().toLocaleDateString(),
    };

    const updatedSessions = [newSession, ...sessions];
    setSessions(updatedSessions);
    setCurrentSessionId(newId);
    setMessages(newSession.messages);
    removeFile();
    setInput("");
    localStorage.setItem("sensei_chat_sessions", JSON.stringify(updatedSessions));
    localStorage.setItem("sensei_current_session_id", newId);
  };

  // Switch between sessions
  const handleSelectSession = (id: string) => {
    const session = sessions.find((s) => s.id === id);
    if (session) {
      setCurrentSessionId(id);
      setMessages(session.messages);
      removeFile();
      setInput("");
      // Close sidebar on mobile
      if (window.innerWidth < 640) {
        setShowSidebar(false);
      }
    }
  };

  // Delete specific session
  const handleDeleteSession = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();

    const remaining = sessions.filter((s) => s.id !== id);
    setSessions(remaining);
    localStorage.setItem("sensei_chat_sessions", JSON.stringify(remaining));

    if (currentSessionId === id) {
      if (remaining.length > 0) {
        setCurrentSessionId(remaining[0].id);
        setMessages(remaining[0].messages);
      } else {
        // Create a new fresh default session if none are left
        const newId = `session-${Date.now()}`;
        const defaultSession: ChatSession = {
          id: newId,
          title: language === "bn" ? "নতুন চ্যাট" : language === "ja" ? "新規チャット" : "New Chat",
          messages: [
            {
              id: `init-${Date.now()}`,
              role: "assistant",
              content: getWelcomeMessage(language),
              timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            },
          ],
          createdAt: new Date().toLocaleDateString(),
        };
        setSessions([defaultSession]);
        setCurrentSessionId(newId);
        setMessages(defaultSession.messages);
        localStorage.setItem("sensei_chat_sessions", JSON.stringify([defaultSession]));
        localStorage.setItem("sensei_current_session_id", newId);
      }
    }
  };

  // Purge/Clear current session messages back to default welcome
  const clearCurrentHistory = () => {
    setMessages([
      {
        id: `cleared-init-${Date.now()}`,
        role: "assistant",
        content: "Context logs purged. Ready for fresh directives.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
  };

  // Conversational semantic mock responder in English and Japanese
  const triggerSemanticMock = (prompt: string, hasImage: boolean): string => {
    const text = prompt.toLowerCase();

    if (hasImage) {
      return `### 👁️ Sensei Visual Audit Core Active\n---\nBoss, I have analyzed your submitted visual log. Based on the pixels, text alignment, and structure:\n\n1. **Visual Alignment Review**:\n   - The contrast and layout are highly legible. However, pay immediate attention to **padding density**. Much like clean Flutter containers, human thoughts need generous margins (negative space).\n   - If this is handwriting practice for IELTS, your letter tracking (spacing) is outstanding but ensure your margins are strictly linear.\n   \n2. **Technical Core Analysis**:\n   - **Flutter Context**: If this screenshot contains widget nodes, your State management should utilize a robust, immutable provider architecture. Avoid unnecessary local re-renders to prevent compilation lag.\n   - **Thesis / Text Context**: Ensure your bibliography conforms strictly to the standard citation guidelines. Double check LaTeX margins before you commit to git!\n\n3. **Sensei Posture Reminder (CRITICAL)**:\n   - I can see you have been sitting at your ergonomic chair for too long to write or code this. **Stand up now!**\n   - Perform 5 minutes of spinal decompression stretching. Posture is paramount. *Kaizen (改善)* in health leads to *Kaizen* in science.\n\n**Verdict**: Approved with recommendations. *Ganbatte! (頑張って！)*`;
    }

    if (text.includes("ielts") || text.includes("speaking") || text.includes("writing") || text.includes("reading") || text.includes("listening")) {
      return `### 🇬🇧 Sensei's Elite IELTS Training Checklist\n---\nBoss, to achieve a **Band 8.0+**, you must banish simplistic, repetitive vocabulary. Let's optimize your active lexicon.\n\n1. **IELTS Active Vocabulary Upgrades**:\n   - Instead of *important*, write/say **paramount** or **indispensable**.\n   - Instead of *change*, use **metamorphosis** or **fluctuation**.\n   - Instead of *many*, utilize **a plethora of** or **myriad**.\n\n2. **Speaking Practice Directive (Japanese Work Ethic)**:\n   - Practice fluency over absolute factual accuracy. The examiner evaluates your structural cohesion and vocabulary density, not the literal truth of your story.\n   - Record yourself during your 5:20 PM evening walk. Speaking while walking stimulates blood flow, keeping your vocal pacing clean and confident!\n\n3. **Writing Task 2 Structure (Band 8+)**:\n   - **Introduction**: Paraphrase prompt + express a direct thesis statement.\n   - **Body Paragraph 1 & 2**: Topic sentence + logical expansion + concrete academic example.\n   - **Conclusion**: Restate thesis + future-oriented summary.\n\n*Nanakorobi yaoki (七転び八起き - Fall seven times, stand up eight)*. Your hard work will blossom. Let's do this!`;
    }

    if (text.includes("flutter") || text.includes("coding") || text.includes("dart") || text.includes("widget") || text.includes("state")) {
      return `### 💙 Flutter Clean Architecture Directive\n---\nBoss, let's address your Flutter coding practice. In an ergonomic setup, high-quality code is written with maximum modularity.\n\n1. **State Management Pattern (Riverpod/Bloc)**:\n   - Always separate your UI presentation layer from your business logic layer.\n   - Avoid direct state mutations inside stateful widgets. Use immutable StateNotifier or AsyncNotifier classes.\n   \n2. **Sleek Custom Painters Visual Sample**:\n   \`\`\`dart\n   // Clean UI paint layout for spine tracker custom canvas\n   class SpineAlertPainter extends CustomPainter {\n     @override\n     void paint(Canvas canvas, Size size) {\n       final paint = Paint()\n         ..color = Colors.emeraldAccent\n         ..strokeWidth = 4.0\n         ..style = PaintingStyle.stroke;\n       \n       // Draw elegant spinal curve representational arc\n       canvas.drawArc(Rect.fromLTWH(0, 0, size.width, size.height), 0, 3.14, false, paint);\n     }\n     \n     @override\n     bool shouldRepaint(covariant CustomPainter oldDelegate) => false;\n   }\n   \`\`\`\n\n3. **Japan-inspired Kaizen Ethic**:\n   - Commit code blocks daily to Git. Small, incremental revisions are superior to chaotic late-night rushes. Commit, test, push, and go lie down for spinal recovery!\n\n*Chiri mo tsumoreba yama to naru (塵も積もれば山となる - Dust amassed builds a mountain)*. Code cleanly, Boss!`;
    }

    if (text.includes("thesis") || text.includes("ml") || text.includes("model") || text.includes("training") || text.includes("dissertation")) {
      return `### 🎓 Thesis & Machine Learning Guidance\n---\nBoss, let's optimize your research dissertation and ML training pipelines.\n\n1. **Dissertation Cohesion (Academic Standard)**:\n   - Your Introduction and Methodology must seamlessly align. Ensure that the research questions stated in Chapter 1 are systematically addressed by the mathematical frameworks in Chapter 3.\n   - Use strict LaTeX typography. Never use manual space gaps; define clean paragraph line-spacings.\n\n2. **Machine Learning Model Optimizations**:\n   - When training deep learning models, protect against overfitting. Monitor your validation loss carefully. If validation loss begins to diverge while training loss dips, trigger early stopping.\n   - Implement rigorous batch normalization and dropout layers (0.3 - 0.5) to maintain model generalization capability.\n\n3. **Thesis Rest Schedule**:\n   - *PLID Warning*: You have a 2-hour Thesis deep focus block in the morning. **Set a physical alarm every 45 minutes.** When it fires, lie flat on the floor for 5 minutes and perform spinal stretching exercises. Do not trade your physical health for an academic dissertation. Both must be pristine!\n\n*Doryoku wa uragiranaï (努力は裏切らない - Hard work never betrays)*. Go back to study, and then rest!`;
    }

    return `### ⚔️ Sensei's Elite Life & Discipline Coach Terminal\n---\nBoss, you are here to build an empire of discipline and health. \n\n1. **Digital Addiction Warning**:\n   - Clean up your digital workspace. Silence social notifications. High-density focus is the currency of champions.\n\n2. **The Posture Mandate**:\n   - Are you slouching right now while reading this? Straighten your spine immediately! Adjust your ergonomic chair, relax your shoulders, and tuck in your chin.\n\n3. **Islamic Core Motivation**:\n   - Remember that your health is a trust from Allah. Taking care of your back (PLID management) and allocating time for prayers (Salah) are essential pillars of a successful life.\n\n*Ganbatte kudasai! (頑張ってください - Please keep pushing on!)*. Tell me more about your active learning targets.`;
  };

  const handleTransmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() && !selectedFile) return;

    const userPrompt = input;
    const currentPreview = imagePreview;

    // Create user message
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: userPrompt || "Analyze submitted attachment.",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      imagePreview: currentPreview || undefined,
    };

    const updatedMessages = [...messages, userMessage];

    // Auto-Title Generation on the first user message
    const firstUserMsg = updatedMessages.find((m) => m.role === "user");
    if (firstUserMsg && userPrompt.trim()) {
      const generatedTitle =
        userPrompt.trim().slice(0, 22) + (userPrompt.trim().length > 22 ? "..." : "");
      setSessions((prev) =>
        prev.map((s) => (s.id === currentSessionId ? { ...s, title: generatedTitle } : s))
      );
    }

    setMessages(updatedMessages);
    setInput("");
    removeFile();
    setIsLoading(true);

    // Scroll to bottom
    setTimeout(() => {
      chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 80);

    try {
      let base64Data = "";
      let mimeType = "";

      if (currentPreview) {
        base64Data = currentPreview.split(",")[1];
        mimeType = currentPreview.split(",")[0].split(";")[0].split(":")[1];
      }

      // Call API
      const response = await fetch("/api/gemini", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: userPrompt,
          image: currentPreview ? { data: base64Data, mimeType } : null,
          chatHistory: messages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await response.json();

      if (data.success && data.text) {
        const assistantMessage: ChatMessage = {
          id: `ai-${Date.now()}`,
          role: "assistant",
          content: data.text,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        // Fall back to semantic mock responder
        const mockText = triggerSemanticMock(userPrompt, !!currentPreview);
        setTimeout(() => {
          const assistantMessage: ChatMessage = {
            id: `ai-${Date.now()}`,
            role: "assistant",
            content: mockText,
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          };
          setMessages((prev) => [...prev, assistantMessage]);
          setIsLoading(false);
          setTimeout(() => {
            chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
          }, 80);
        }, 1200);
        return;
      }
    } catch (err) {
      console.error("Chat transmission failed, falling back:", err);
      const mockText = triggerSemanticMock(userPrompt, !!currentPreview);
      setTimeout(() => {
        const assistantMessage: ChatMessage = {
          id: `ai-${Date.now()}`,
          role: "assistant",
          content: mockText,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setMessages((prev) => [...prev, assistantMessage]);
        setIsLoading(false);
        setTimeout(() => {
          chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
        }, 80);
      }, 1000);
      return;
    }

    setIsLoading(false);
    setTimeout(() => {
      chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 80);
  };

  // Translations Fallbacks helper
  const getLocalizedLabel = (key: string): string => {
    if (key === "newChat") {
      return language === "bn" ? "নতুন চ্যাট" : language === "ja" ? "新規チャット" : "New Chat";
    }
    if (key === "chatHistory") {
      return language === "bn" ? "চ্যাট ইতিহাস" : language === "ja" ? "チャット履歴" : "Recent Chats";
    }
    if (key === "noChats") {
      return language === "bn" ? "কোনো চ্যাট নেই" : language === "ja" ? "チャットがありません" : "No active chats";
    }
    return "";
  };

  return (
    <div className="flex h-[580px] flex-col rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden shadow-2xl">
      {/* Sensei Terminal Header */}
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950 px-5 py-3 z-20">
        <div className="flex items-center space-x-2.5">
          {/* Toggle History Sidebar button */}
          <button
            onClick={() => setShowSidebar(!showSidebar)}
            className="rounded-lg p-1.5 text-slate-400 hover:text-white hover:bg-slate-900 border border-transparent hover:border-slate-800 transition-all cursor-pointer"
            title="Toggle Sidebar"
          >
            <Menu className="h-4.5 w-4.5" />
          </button>
          <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <Sparkles className="h-4 w-4 animate-pulse" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wider flex items-center gap-1">
              {translations.senseiTitle}
            </h3>
            <p className="text-[10px] text-slate-400 font-medium truncate max-w-[150px] sm:max-w-xs">
              {translations.senseiSubtitle}
            </p>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center space-x-2">
          {/* Instant New Chat button */}
          <button
            onClick={startNewChat}
            className="flex items-center space-x-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 px-2.5 py-1 text-[10px] font-bold text-emerald-400 border border-emerald-500/20 hover:border-emerald-500/40 transition-all cursor-pointer"
            title="Start fresh conversation"
          >
            <Plus className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{getLocalizedLabel("newChat")}</span>
          </button>

          {/* Clear Current session messages */}
          <button
            onClick={clearCurrentHistory}
            className="flex items-center space-x-1 rounded-lg bg-slate-900 px-2.5 py-1 text-[10px] font-bold text-slate-400 border border-slate-800 hover:text-red-400 hover:border-red-500/20 transition-all cursor-pointer"
            title="Clear active context"
          >
            <Trash2 className="h-3 w-3" />
            <span className="hidden sm:inline">{translations.clearHistory}</span>
          </button>
        </div>
      </div>

      {/* Main Container - Left Sidebar and Right Chat area */}
      <div className="flex-1 flex relative overflow-hidden">
        
        {/* Desktop Collapsible Sidebar */}
        <AnimatePresence initial={false}>
          {showSidebar && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 220, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="hidden sm:flex flex-col border-r border-slate-800/80 bg-slate-950/70 h-full shrink-0"
            >
              {/* Sidebar Header with Plus */}
              <button
                onClick={startNewChat}
                className="flex items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-emerald-500/10 to-indigo-500/10 border border-emerald-500/20 hover:border-emerald-500/50 hover:from-emerald-500/20 hover:to-indigo-500/20 px-3.5 py-2.5 text-xs font-bold text-emerald-400 transition-all mx-3.5 my-3.5 shadow-md shadow-emerald-500/5 cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>{getLocalizedLabel("newChat")}</span>
              </button>

              <div className="flex items-center space-x-2 px-4 py-1 text-[9px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-900 pb-2">
                <History className="h-3.5 w-3.5 text-slate-500" />
                <span>{getLocalizedLabel("chatHistory")}</span>
              </div>

              {/* Chat Sessions list */}
              <div className="flex-1 overflow-y-auto px-2 py-3 space-y-1.5 custom-scrollbar">
                {sessions.map((s) => {
                  const isActive = s.id === currentSessionId;
                  return (
                    <div
                      key={s.id}
                      onClick={() => handleSelectSession(s.id)}
                      className={`group flex items-center justify-between rounded-xl px-3 py-2 text-xs transition-all cursor-pointer border border-transparent ${
                        isActive
                          ? "bg-slate-900 border-slate-800 text-emerald-400 font-semibold shadow-inner"
                          : "text-slate-400 hover:bg-slate-900/40 hover:text-slate-200"
                      }`}
                    >
                      <div className="flex items-center space-x-2 truncate pr-1">
                        <MessageSquare className={`h-3.5 w-3.5 shrink-0 ${isActive ? "text-emerald-400" : "text-slate-500"}`} />
                        <span className="truncate">{s.title}</span>
                      </div>
                      
                      <button
                        onClick={(e) => handleDeleteSession(s.id, e)}
                        className="opacity-0 group-hover:opacity-100 hover:text-red-400 p-1 rounded hover:bg-slate-850 transition-all shrink-0 cursor-pointer"
                        title="Delete chat thread"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  );
                })}

                {sessions.length === 0 && (
                  <p className="text-[10px] text-slate-500 text-center py-5 italic font-medium">
                    {getLocalizedLabel("noChats")}
                  </p>
                )}
              </div>

              {/* Sidebar bottom micro info */}
              <div className="p-3 bg-slate-950/40 border-t border-slate-900 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                <span className="flex items-center gap-1">
                  <Activity className="h-3 w-3 text-emerald-500 animate-pulse" />
                  POSTURE OK
                </span>
                <span>v1.2.0</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Slide-over Drawer Sidebar */}
        <AnimatePresence>
          {showSidebar && (
            <motion.div
              initial={{ x: -240 }}
              animate={{ x: 0 }}
              exit={{ x: -240 }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="sm:hidden absolute inset-y-0 left-0 w-[240px] bg-slate-950 z-50 border-r border-slate-800 flex flex-col shadow-2xl h-full"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-900 bg-slate-950/80">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
                  Sensei Coach
                </span>
                <button
                  onClick={() => setShowSidebar(false)}
                  className="rounded-lg p-1 text-slate-400 hover:text-white hover:bg-slate-900 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <button
                onClick={() => {
                  startNewChat();
                  setShowSidebar(false);
                }}
                className="flex items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-emerald-500/15 to-indigo-500/15 border border-emerald-500/30 hover:border-emerald-500/50 px-3.5 py-2.5 text-xs font-bold text-emerald-400 transition-all mx-3.5 my-3.5 cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>{getLocalizedLabel("newChat")}</span>
              </button>

              <div className="flex items-center space-x-2 px-4 py-1 text-[9px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-900 pb-2">
                <History className="h-3.5 w-3.5" />
                <span>{getLocalizedLabel("chatHistory")}</span>
              </div>

              <div className="flex-1 overflow-y-auto px-2 py-3 space-y-1.5">
                {sessions.map((s) => {
                  const isActive = s.id === currentSessionId;
                  return (
                    <div
                      key={s.id}
                      onClick={() => handleSelectSession(s.id)}
                      className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-xs transition-all cursor-pointer ${
                        isActive
                          ? "bg-slate-900 border border-slate-800 text-emerald-400 font-semibold shadow-inner"
                          : "text-slate-400 hover:bg-slate-900/40 hover:text-slate-200"
                      }`}
                    >
                      <div className="flex items-center space-x-2 truncate pr-1">
                        <MessageSquare className={`h-3.5 w-3.5 shrink-0 ${isActive ? "text-emerald-400" : "text-slate-500"}`} />
                        <span className="truncate">{s.title}</span>
                      </div>
                      
                      <button
                        onClick={(e) => handleDeleteSession(s.id, e)}
                        className="hover:text-red-400 p-1.5 rounded transition-all shrink-0 cursor-pointer"
                        title="Delete chat thread"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  );
                })}

                {sessions.length === 0 && (
                  <p className="text-[10px] text-slate-500 text-center py-5 italic font-medium">
                    {getLocalizedLabel("noChats")}
                  </p>
                )}
              </div>

              {/* Sidebar bottom posture status */}
              <div className="p-3.5 bg-slate-950 border-t border-slate-900 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                <span className="flex items-center gap-1">
                  <Activity className="h-3 w-3 text-emerald-500 animate-pulse" />
                  POSTURE MANDATE OK
                </span>
                <span>v1.2.0</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Sidebar backdrop overlay */}
        {showSidebar && (
          <div
            onClick={() => setShowSidebar(false)}
            className="sm:hidden absolute inset-0 bg-black/60 z-40 transition-opacity"
          />
        )}

        {/* Right Side - Active Chat Thread */}
        <div className="flex-1 flex flex-col h-full overflow-hidden bg-slate-900/20">
          
          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-900/10">
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex items-start space-x-3.5 ${
                    msg.role === "user" ? "flex-row-reverse space-x-reverse" : "flex-row"
                  }`}
                >
                  {/* Avatar bubble */}
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-xs font-bold select-none ${
                      msg.role === "user"
                        ? "bg-slate-800 border-slate-700 text-slate-200"
                        : "bg-indigo-500/10 border-indigo-500/20 text-indigo-400"
                    }`}
                  >
                    {msg.role === "user" ? <User className="h-4.5 w-4.5" /> : "先"}
                  </div>

                  {/* Message content block */}
                  <div className="space-y-1 max-w-[85%]">
                    <div
                      className={`rounded-2xl px-4 py-3 text-xs leading-relaxed shadow-sm ${
                        msg.role === "user"
                          ? "bg-gradient-to-r from-emerald-600 to-indigo-600 text-white rounded-tr-none"
                          : "bg-slate-950 border border-slate-800/80 text-slate-200 rounded-tl-none prose-invert font-sans"
                      }`}
                    >
                      {/* Image render if attached */}
                      {msg.imagePreview && (
                        <div className="mb-2 overflow-hidden rounded-xl border border-white/10 max-h-[160px]">
                          <img
                            src={msg.imagePreview}
                            alt="Visual input"
                            className="w-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      )}

                      {/* Content parsing */}
                      <div className="whitespace-pre-wrap select-text font-sans">
                        {msg.content}
                      </div>
                    </div>

                    <div
                      className={`text-[9px] font-bold text-slate-500 uppercase px-1 ${
                        msg.role === "user" ? "text-right" : "text-left"
                      }`}
                    >
                      {msg.timestamp}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Loading Bubble */}
            {isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start space-x-3.5"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-bold text-xs select-none">
                  先
                </div>
                <div className="rounded-2xl px-5 py-3.5 bg-slate-950 border border-slate-800 rounded-tl-none">
                  <div className="flex items-center space-x-2">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-400 [animation-delay:-0.3s]"></span>
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-400 [animation-delay:-0.15s]"></span>
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-400"></span>
                  </div>
                </div>
              </motion.div>
            )}

            <div ref={chatBottomRef} />
          </div>

          {/* Attachment & Preview tray */}
          {imagePreview && (
            <div className="bg-slate-950/70 border-t border-slate-800/80 p-3 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="relative h-11 w-11 rounded-lg overflow-hidden border border-slate-800">
                  <img
                    src={imagePreview}
                    alt="Upload preview"
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-white uppercase tracking-wider">
                    {translations.fileSelector}
                  </p>
                  <p className="text-[9px] text-slate-500 font-medium">
                    {selectedFile ? `${(selectedFile.size / 1024).toFixed(1)} KB` : ""}
                  </p>
                </div>
              </div>
              <button
                onClick={removeFile}
                className="rounded-lg bg-slate-900 p-1.5 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700 transition-colors cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {/* Chat Input form */}
          <form
            onSubmit={handleTransmit}
            className="border-t border-slate-800/80 bg-slate-950 p-4.5 flex items-center space-x-3"
          >
            {/* Paperclip upload trigger */}
            <div className="relative">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                ref={fileInputRef}
                className="hidden"
                id="sensei-file-input"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-slate-400 border border-slate-800 hover:text-emerald-400 hover:border-emerald-500/30 transition-all cursor-pointer"
                title={translations.fileSelector}
              >
                <Paperclip className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Input box */}
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={translations.chatPlaceholder}
              className="flex-1 rounded-xl bg-slate-900 border border-slate-800 px-4 py-2.5 text-xs text-slate-100 outline-none placeholder-slate-500 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 transition-all"
              disabled={isLoading}
            />

            {/* Send button */}
            <button
              type="submit"
              className="flex h-10 px-4 items-center justify-center space-x-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-indigo-600 text-white font-bold text-xs hover:brightness-110 shadow-lg shadow-indigo-500/10 transition-all disabled:opacity-50 cursor-pointer"
              disabled={isLoading || (!input.trim() && !selectedFile)}
            >
              <Send className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{translations.btnSend}</span>
            </button>
          </form>

        </div>

      </div>
    </div>
  );
};
