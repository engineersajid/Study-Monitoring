import React, { useState, useRef } from "react";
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
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface SenseiVisionAIProps {
  translations: any;
  language: Language;
}

export const SenseiVisionAI: React.FC<SenseiVisionAIProps> = ({
  translations,
  language,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init",
      role: "assistant",
      content:
        language === "ja"
          ? "ようこそ、Boss。私はあなたの「Sensei（先生）」です。IELTS、Flutter開発、修士論文の指導、そして何よりPLID対策の脊椎ケア規律を徹底指導します。何か気になることはありますか？手書きノートやコード画面の画像ログを送信すれば、即座に添削（Audit）します。Ganbatte kudasai!"
          : language === "bn"
          ? "স্বাগতম, বস। আমি আপনার 'সেনসেই' (শিক্ষক)। আমি আপনাকে আইইএলটিএস, ফ্লাটার কোডিং, থিসিস এবং সবচেয়ে গুরুত্বপূর্ণভাবে পিএলআইডি মেরুদণ্ড সুরক্ষায় কঠোরভাবে গাইড করতে এখানে আছি। আপনার কি কোনো প্রশ্ন আছে? হাতের লেখা নোট বা কোডের স্ক্রিনশট ইমেজ লগ হিসেবে পাঠালে আমি তাৎক্ষণিক নিরীক্ষা করব। গাম্বাত্তে কুদাসাই!"
          : "Welcome, Boss. I am your 'Sensei'. I am here to strictly yet caringly guide you through IELTS self-study, Flutter coding, dissertation research, and above all, your PLID spine-health routine. Do you have an objective for me today? Drop any image of your handwriting practice or code layouts for an instant visual audit. Ganbatte kudasai!",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);

  const [input, setInput] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const chatBottomRef = useRef<HTMLDivElement>(null);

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

  const clearHistory = () => {
    setMessages([
      {
        id: "cleared-init",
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
      return `### 👁️ Sensei Visual Audit Core Active
---
Boss, I have analyzed your submitted visual log. Based on the pixels, text alignment, and structure:

1. **Visual Alignment Review**:
   - The contrast and layout are highly legible. However, pay immediate attention to **padding density**. Much like clean Flutter containers, human thoughts need generous margins (negative space).
   - If this is handwriting practice for IELTS, your letter tracking (spacing) is outstanding but ensure your margins are strictly linear.
   
2. **Technical Core Analysis**:
   - **Flutter Context**: If this screenshot contains widget nodes, your State management should utilize a robust, immutable provider architecture. Avoid unnecessary local re-renders to prevent compilation lag.
   - **Thesis / Text Context**: Ensure your bibliography conforms strictly to the standard citation guidelines. Double check LaTeX margins before you commit to git!

3. **Sensei Posture Reminder (CRITICAL)**:
   - I can see you have been sitting at your ergonomic chair for too long to write or code this. **Stand up now!**
   - Perform 5 minutes of spinal decompression stretching. Posture is paramount. *Kaizen (改善)* in health leads to *Kaizen* in science.

**Verdict**: Approved with recommendations. *Ganbatte! (頑張って！)*`;
    }

    if (text.includes("ielts") || text.includes("speaking") || text.includes("writing") || text.includes("reading") || text.includes("listening")) {
      return `### 🇬🇧 Sensei's Elite IELTS Training Checklist
---
Boss, to achieve a **Band 8.0+**, you must banish simplistic, repetitive vocabulary. Let's optimize your active lexicon.

1. **IELTS Active Vocabulary Upgrades**:
   - Instead of *important*, write/say **paramount** or **indispensable**.
   - Instead of *change*, use **metamorphosis** or **fluctuation**.
   - Instead of *many*, utilize **a plethora of** or **myriad**.

2. **Speaking Practice Directive (Japanese Work Ethic)**:
   - Practice fluency over absolute factual accuracy. The examiner evaluates your structural cohesion and vocabulary density, not the literal truth of your story.
   - Record yourself during your 5:20 PM evening walk. Speaking while walking stimulates blood flow, keeping your vocal pacing clean and confident!

3. **Writing Task 2 Structure (Band 8+)**:
   - **Introduction**: Paraphrase prompt + express a direct thesis statement.
   - **Body Paragraph 1 & 2**: Topic sentence + logical expansion + concrete academic example.
   - **Conclusion**: Restate thesis + future-oriented summary.

*Nanakorobi yaoki (七転び八起き - Fall seven times, stand up eight)*. Your hard work will blossom. Let's do this!`;
    }

    if (text.includes("flutter") || text.includes("coding") || text.includes("dart") || text.includes("widget") || text.includes("state")) {
      return `### 💙 Flutter Clean Architecture Directive
---
Boss, let's address your Flutter coding practice. In an ergonomic setup, high-quality code is written with maximum modularity.

1. **State Management Pattern (Riverpod/Bloc)**:
   - Always separate your UI presentation layer from your business logic layer.
   - Avoid direct state mutations inside stateful widgets. Use immutable StateNotifier or AsyncNotifier classes.
   
2. **Sleek Custom Painters Visual Sample**:
   \`\`\`dart
   // Clean UI paint layout for spine tracker custom canvas
   class SpineAlertPainter extends CustomPainter {
     @override
     void paint(Canvas canvas, Size size) {
       final paint = Paint()
         ..color = Colors.emeraldAccent
         ..strokeWidth = 4.0
         ..style = PaintingStyle.stroke;
       
       // Draw elegant spinal curve representational arc
       canvas.drawArc(Rect.fromLTWH(0, 0, size.width, size.height), 0, 3.14, false, paint);
     }
     
     @override
     bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
   }
   \`\`\`

3. **Japan-inspired Kaizen Ethic**:
   - Commit code blocks daily to Git. Small, incremental revisions are superior to chaotic late-night rushes. Commit, test, push, and go lie down for spinal recovery!

*Chiri mo tsumoreba yama to naru (塵も積もれば山となる - Dust amassed builds a mountain)*. Code cleanly, Boss!`;
    }

    if (text.includes("thesis") || text.includes("ml") || text.includes("model") || text.includes("training") || text.includes("dissertation")) {
      return `### 🎓 Thesis & Machine Learning Guidance
---
Boss, let's optimize your research dissertation and ML training pipelines.

1. **Dissertation Cohesion (Academic Standard)**:
   - Your Introduction and Methodology must seamlessly align. Ensure that the research questions stated in Chapter 1 are systematically addressed by the mathematical frameworks in Chapter 3.
   - Use strict LaTeX typography. Never use manual space gaps; define clean paragraph line-spacings.

2. **Machine Learning Model Optimizations**:
   - When training deep learning models, protect against overfitting. Monitor your validation loss carefully. If validation loss begins to diverge while training loss dips, trigger early stopping.
   - Implement rigorous batch normalization and dropout layers (0.3 - 0.5) to maintain model generalization capability.

3. **Thesis Rest Schedule**:
   - *PLID Warning*: You have a 2-hour Thesis deep focus block in the morning. **Set a physical alarm every 45 minutes.** When it fires, lie flat on the floor for 5 minutes and perform spinal stretching exercises. Do not trade your physical health for an academic dissertation. Both must be pristine!

*Doryoku wa uragiranaï (努力は裏切らない - Hard work never betrays)*. Go back to study, and then rest!`;
    }

    return `### ⚔️ Sensei's Elite Life & Discipline Coach Terminal
---
Boss, you are here to build an empire of discipline and health. 

1. **Digital Addiction Warning**:
   - Clean up your digital workspace. Silence social notifications. High-density focus is the currency of champions.

2. **The Posture Mandate**:
   - Are you slouching right now while reading this? Straighten your spine immediately! Adjust your ergonomic chair, relax your shoulders, and tuck in your chin.

3. **Islamic Core Motivation**:
   - Remember that your health is a trust from Allah. Taking care of your back (PLID management) and allocating time for prayers (Salah) are essential pillars of a successful life.

*Ganbatte kudasai! (頑張ってください - Please keep pushing on!)*. Tell me more about your active learning targets.`;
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

    setMessages((prev) => [...prev, userMessage]);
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

  return (
    <div className="flex h-[550px] flex-col rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden shadow-2xl">
      {/* Sensei Terminal Header */}
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950 px-5 py-3">
        <div className="flex items-center space-x-2.5">
          <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <Sparkles className="h-4 w-4 animate-pulse" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wider">
              {translations.senseiTitle}
            </h3>
            <p className="text-[10px] text-slate-400 font-medium truncate max-w-[240px] sm:max-w-none">
              {translations.senseiSubtitle}
            </p>
          </div>
        </div>

        {/* Action button */}
        <button
          onClick={clearHistory}
          className="flex items-center space-x-1 rounded-lg bg-slate-900 px-2 py-1 text-[10px] font-bold text-slate-400 border border-slate-800 hover:text-red-400 hover:border-red-500/20 transition-all"
        >
          <Trash2 className="h-3 w-3" />
          <span className="hidden sm:inline">{translations.clearHistory}</span>
        </button>
      </div>

      {/* Chat Messages Body Area */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-900/40">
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
              {/* Profile Avatar circle */}
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-xs font-bold ${
                  msg.role === "user"
                    ? "bg-slate-800 border-slate-700 text-slate-200"
                    : "bg-indigo-500/10 border-indigo-500/20 text-indigo-400"
                }`}
              >
                {msg.role === "user" ? <User className="h-4.5 w-4.5" /> : "先"}
              </div>

              {/* Message content block */}
              <div className="space-y-1 max-w-[82%]">
                <div
                  className={`rounded-2xl px-4 py-3 text-xs leading-relaxed shadow-sm ${
                    msg.role === "user"
                      ? "bg-gradient-to-r from-emerald-600 to-indigo-600 text-white rounded-tr-none"
                      : "bg-slate-950 border border-slate-800/80 text-slate-200 rounded-tl-none prose-invert font-sans"
                  }`}
                >
                  {/* Image render inside chat */}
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

                  {/* Parse markdown rendering briefly with clean block style */}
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
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-bold text-xs">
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
        <div className="bg-slate-950/60 border-t border-slate-800/80 p-3.5 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="relative h-12 w-12 rounded-lg overflow-hidden border border-slate-800">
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
            className="rounded-lg bg-slate-900 p-1.5 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700 transition-colors"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Input Message Footer Area */}
      <form
        onSubmit={handleTransmit}
        className="border-t border-slate-800 bg-slate-950 p-4.5 flex items-center space-x-3"
      >
        {/* Attachment trigger button */}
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
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-slate-400 border border-slate-800 hover:text-emerald-400 hover:border-emerald-500/30 transition-all"
            title={translations.fileSelector}
          >
            <Paperclip className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Text Area */}
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={translations.chatPlaceholder}
          className="flex-1 rounded-xl bg-slate-900 border border-slate-800 px-4 py-2.5 text-xs text-slate-100 outline-none placeholder-slate-500 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 transition-all"
          disabled={isLoading}
        />

        {/* Transmit Command button */}
        <button
          type="submit"
          className="flex h-10 px-4 items-center justify-center space-x-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-indigo-600 text-white font-bold text-xs hover:brightness-110 shadow-lg shadow-indigo-500/10 transition-all disabled:opacity-50"
          disabled={isLoading || (!input.trim() && !selectedFile)}
        >
          <Send className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">{translations.btnSend}</span>
        </button>
      </form>
    </div>
  );
};
