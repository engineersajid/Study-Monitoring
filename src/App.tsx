import { useState, useEffect } from "react";
import { ScheduleItem, Language, Theme } from "./types";
import { DEFAULT_SCHEDULE_ITEMS, SCHEDULE_TITLES, LAYOUT_TRANSLATIONS } from "./data";
import { Header } from "./components/Header";
import { MainDashboard } from "./components/MainDashboard";
import { ProfileSidebar } from "./components/ProfileSidebar";
import { WorkspaceTimeline } from "./components/WorkspaceTimeline";
import { AnalyticsMatrix } from "./components/AnalyticsMatrix";
import { SenseiVisionAI } from "./components/SenseiVisionAI";
import { TaskCreatorModal } from "./components/TaskCreatorModal";
import { QuranWebsite } from "./components/QuranWebsite";
import { FloatingAssistant } from "./components/FloatingAssistant";
import { Calendar, BarChart3, Bot, AlertCircle, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { sortScheduleByTime } from "./utils";

export default function App() {
  // Localization state
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("boss_planner_lang");
    return (saved as Language) || "en";
  });

  // Theme state
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("boss_planner_theme");
    return (saved as Theme) || "slate";
  });

  // Schedule list state
  const [schedule, setSchedule] = useState<ScheduleItem[]>(() => {
    const saved = localStorage.getItem("boss_planner_schedule");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved schedule, resetting.");
      }
    }
    // Default hydration
    return DEFAULT_SCHEDULE_ITEMS.map((item) => ({
      ...item,
      title: SCHEDULE_TITLES[item.id]?.en || "Objective node",
    })) as ScheduleItem[];
  });

  // App routing tab
  const [activeTab, setActiveTab] = useState<"timeline" | "analytics" | "sensei">("timeline");

  // Custom categories state persistent in localStorage
  const [customCategories, setCustomCategories] = useState<string[]>(() => {
    const saved = localStorage.getItem("boss_planner_custom_categories");
    return saved ? JSON.parse(saved) : [];
  });

  const handleAddCustomCategory = (newCat: string) => {
    if (newCat && !customCategories.includes(newCat)) {
      const updated = [...customCategories, newCat];
      setCustomCategories(updated);
      localStorage.setItem("boss_planner_custom_categories", JSON.stringify(updated));
    }
  };

  const handleDeleteCustomCategory = (catToDelete: string) => {
    const updated = customCategories.filter((c) => c !== catToDelete);
    setCustomCategories(updated);
    localStorage.setItem("boss_planner_custom_categories", JSON.stringify(updated));
    
    // Reset any schedule items referencing this deleted category back to general
    setSchedule((prev) =>
      prev.map((item) =>
        item.category === catToDelete ? { ...item, category: "general" as any } : item
      )
    );
    triggerToast(
      language === "bn"
        ? "ক্যাটেগরি মুছে ফেলা হয়েছে!"
        : language === "ja"
        ? "カテゴリーを削除しました！"
        : "Category deleted successfully!",
      "success"
    );
  };

  const handleEditCustomCategory = (oldCat: string, newCat: string) => {
    const cleaned = newCat.trim();
    if (!cleaned || oldCat === cleaned) return;
    
    // If the new category name is already in custom categories, don't allow duplicate
    if (customCategories.includes(cleaned)) {
      triggerToast(
        language === "bn"
          ? "এই ক্যাটেগরি ইতিমধ্যেই বিদ্যমান!"
          : language === "ja"
          ? "このカテゴリーは既に存在します！"
          : "Category already exists!",
        "error"
      );
      return;
    }

    const updated = customCategories.map((c) => (c === oldCat ? cleaned : c));
    setCustomCategories(updated);
    localStorage.setItem("boss_planner_custom_categories", JSON.stringify(updated));

    // Update existing schedule items referencing the old category
    setSchedule((prev) =>
      prev.map((item) =>
        item.category === oldCat ? { ...item, category: cleaned as any } : item
      )
    );
    triggerToast(
      language === "bn"
        ? "ক্যাটেগরি সংশোধন করা হয়েছে!"
        : language === "ja"
        ? "カテゴリーを更新しました！"
        : "Category renamed successfully!",
      "success"
    );
  };

  // Custom modal state
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Toast notifier state
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  // Connectivity status indicator
  const [isOnline, setIsOnline] = useState(true);

  // Al-Quran view routing state
  const [isQuranMode, setIsQuranMode] = useState(false);

  // Save changes to localStorage on any state modification
  useEffect(() => {
    localStorage.setItem("boss_planner_schedule", JSON.stringify(schedule));
  }, [schedule]);

  useEffect(() => {
    localStorage.setItem("boss_planner_lang", language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem("boss_planner_theme", theme);
    // Apply background colors to root and body elements for absolute fluid immersion
    const root = document.documentElement;
    const colors = {
      slate: "#020617",
      emerald: "#031d16",
      indigo: "#05031a",
      amber: "#110902",
      crimson: "#0f0202",
    };
    root.style.backgroundColor = colors[theme];
    document.body.style.backgroundColor = colors[theme];
  }, [theme]);

  // Synchronize dynamic default titles on language switches if they haven't been edited
  useEffect(() => {
    setSchedule((prev) =>
      prev.map((item) => {
        const translations = SCHEDULE_TITLES[item.id];
        if (translations) {
          // If the title matches either of English, Bengali or Japanese of that node ID,
          // it is a default un-edited item, so keep syncing its text cleanly
          const isUnedited =
            item.title === translations.en ||
            item.title === translations.bn ||
            item.title === translations.ja;

          if (isUnedited) {
            return {
              ...item,
              title: translations[language],
            };
          }
        }
        return item;
      })
    );
  }, [language]);

  // Check backend server health and configure active state
  useEffect(() => {
    const checkBackend = async () => {
      try {
        const res = await fetch("/api/health");
        if (res.ok) {
          // Let's also do a dry probe to see if Gemini key is active
          const geminiProbe = await fetch("/api/gemini", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ prompt: "hello" }),
          });
          const data = await geminiProbe.json();
          if (data.apiKeyMissing) {
            setIsOnline(false); // fall back to mock
          } else {
            setIsOnline(true); // online active
          }
        } else {
          setIsOnline(false);
        }
      } catch (e) {
        setIsOnline(false);
      }
    };
    checkBackend();
  }, []);

  // Trigger brief alert Toast
  const triggerToast = (message: string, type: "success" | "error" = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const handleAddTask = (newTask: Omit<ScheduleItem, "id" | "isCompleted">) => {
    const item: ScheduleItem = {
      ...newTask,
      id: `task-${Date.now()}`,
      isCompleted: false,
    };
    setSchedule((prev) => sortScheduleByTime([...prev, item]));
    triggerToast(translations.taskCreatedSuccess, "success");
  };

  const translations = LAYOUT_TRANSLATIONS[language] || LAYOUT_TRANSLATIONS.en;

  const themeBgClasses = {
    slate: "bg-slate-950 text-slate-100 selection:bg-indigo-500/30 selection:text-white",
    emerald: "bg-[#031d16] text-emerald-100 selection:bg-emerald-500/30 selection:text-white",
    indigo: "bg-[#05031a] text-indigo-100 selection:bg-indigo-500/30 selection:text-white",
    amber: "bg-[#110902] text-amber-100 selection:bg-amber-500/30 selection:text-white",
    crimson: "bg-[#0f0202] text-rose-100 selection:bg-rose-500/30 selection:text-white",
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${themeBgClasses[theme]}`}>
      {/* Dynamic Toast banner notifications */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-20 left-1/2 z-50 -translate-x-1/2 flex items-center space-x-2.5 rounded-xl border border-emerald-500/20 bg-slate-900 px-4 py-3 shadow-2xl"
          >
            {toast.type === "success" ? (
              <CheckCircle2 className="h-4.5 w-4.5 text-emerald-400" />
            ) : (
              <AlertCircle className="h-4.5 w-4.5 text-red-400" />
            )}
            <span className="text-xs font-bold text-slate-100">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header component */}
      <Header
        language={language}
        setLanguage={setLanguage}
        translations={translations}
        isOnline={isOnline}
        theme={theme}
        setTheme={setTheme}
        isQuranMode={isQuranMode}
        setIsQuranMode={setIsQuranMode}
      />

      <AnimatePresence mode="wait">
        {isQuranMode ? (
          <QuranWebsite
            onBack={() => setIsQuranMode(false)}
            language={language}
            theme={theme}
          />
        ) : (
          <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        {/* Three Card grid dashboard containing current focus, spine countdown, motivation hub */}
        <MainDashboard
          schedule={schedule}
          translations={translations}
          language={language}
          theme={theme}
        />

        {/* Dynamic Split section layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Main workspace section area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Visual Navigation Tab bar switcher */}
            <div className="flex border-b border-slate-800 bg-slate-900/25 rounded-xl p-1 border">
              <button
                onClick={() => setActiveTab("timeline")}
                className={`flex flex-1 items-center justify-center space-x-2.5 rounded-lg py-3 text-xs font-bold transition-all ${
                  activeTab === "timeline"
                    ? "bg-slate-900 text-white border border-slate-800 shadow-md"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Calendar className="h-4 w-4" />
                <span>{translations.tabWorkspace}</span>
              </button>

              <button
                onClick={() => setActiveTab("analytics")}
                className={`flex flex-1 items-center justify-center space-x-2.5 rounded-lg py-3 text-xs font-bold transition-all ${
                  activeTab === "analytics"
                    ? "bg-slate-900 text-white border border-slate-800 shadow-md"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <BarChart3 className="h-4 w-4" />
                <span>{translations.tabAnalytics}</span>
              </button>

              <button
                onClick={() => setActiveTab("sensei")}
                className={`flex flex-1 items-center justify-center space-x-2.5 rounded-lg py-3 text-xs font-bold transition-all ${
                  activeTab === "sensei"
                    ? "bg-slate-900 text-white border border-slate-800 shadow-md"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Bot className="h-4 w-4" />
                <span>{translations.tabSensei}</span>
              </button>
            </div>

            {/* Render selected route Tab screen */}
            <div className="min-h-[400px]">
              <AnimatePresence mode="wait">
                {activeTab === "timeline" && (
                  <motion.div
                    key="timeline-tab"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <WorkspaceTimeline
                      schedule={schedule}
                      setSchedule={setSchedule}
                      translations={translations}
                      language={language}
                      customCategories={customCategories}
                      onDeleteCustomCategory={handleDeleteCustomCategory}
                      onEditCustomCategory={handleEditCustomCategory}
                    />
                  </motion.div>
                )}

                {activeTab === "analytics" && (
                  <motion.div
                    key="analytics-tab"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <AnalyticsMatrix
                      schedule={schedule}
                      translations={translations}
                      language={language}
                    />
                  </motion.div>
                )}

                {activeTab === "sensei" && (
                  <motion.div
                    key="sensei-tab"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <SenseiVisionAI
                      translations={translations}
                      language={language}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Sticky user profile sidebar */}
          <div className="lg:col-span-1">
            <ProfileSidebar
              schedule={schedule}
              onOpenCreate={() => setIsCreateModalOpen(true)}
              translations={translations}
              language={language}
            />
          </div>
        </div>
      </main>
        )}
      </AnimatePresence>

      {/* Task creator modal popup */}
      <AnimatePresence>
        {isCreateModalOpen && (
          <TaskCreatorModal
            isOpen={isCreateModalOpen}
            onClose={() => setIsCreateModalOpen(false)}
            onAddTask={handleAddTask}
            translations={translations}
            language={language}
            customCategories={customCategories}
            onAddCustomCategory={handleAddCustomCategory}
            onDeleteCustomCategory={handleDeleteCustomCategory}
            onEditCustomCategory={handleEditCustomCategory}
            schedule={schedule}
          />
        )}
      </AnimatePresence>

      {/* Globally active draggable & resizable PiP widget and system notifications engine */}
      <FloatingAssistant
        schedule={schedule}
        language={language}
        translations={translations}
      />
    </div>
  );
}
