import React, { useState, useEffect } from "react";
import { ScheduleItem, Language, Quote } from "../types";
import { MOTIVATIONAL_QUOTES } from "../data";
import {
  Clock,
  Heart,
  Activity,
  Shuffle,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  AlertCircle,
  TrendingUp,
  RotateCcw,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface MainDashboardProps {
  schedule: ScheduleItem[];
  translations: any;
  language: Language;
}

export const MainDashboard: React.FC<MainDashboardProps> = ({
  schedule,
  translations,
  language,
}) => {
  // Real-time system clock state
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  
  // Quote index for card C
  const [quoteIndex, setQuoteIndex] = useState(0);

  // Spine Alert Countdown (45-minute Work-Rest block)
  const [spineSecondsLeft, setSpineSecondsLeft] = useState(45 * 60); // 45 minutes in seconds
  const [isSpineTimerActive, setIsSpineTimerActive] = useState(true);

  // Update Clock every second
  useEffect(() => {
    const clockTimer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(clockTimer);
  }, []);

  // Countdown timer logic
  useEffect(() => {
    let timer: any = null;
    if (isSpineTimerActive && spineSecondsLeft > 0) {
      timer = setInterval(() => {
        setSpineSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (spineSecondsLeft === 0) {
      setIsSpineTimerActive(false);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isSpineTimerActive, spineSecondsLeft]);

  // Quote rotation every 15 seconds
  useEffect(() => {
    const quoteTimer = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % MOTIVATIONAL_QUOTES.length);
    }, 15000);
    return () => clearInterval(quoteTimer);
  }, []);

  // Format countdown
  const formatCountdown = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return {
      minutes: mins.toString().padStart(2, "0"),
      seconds: secs.toString().padStart(2, "0"),
    };
  };

  const handleResetSpineTimer = () => {
    setSpineSecondsLeft(45 * 60);
    setIsSpineTimerActive(true);
  };

  // Time conversion & matching logic
  const getActiveTask = (): ScheduleItem | null => {
    // Current minutes since midnight
    const currentHour = currentTime.getHours();
    const currentMin = currentTime.getMinutes();
    const currentTotalMins = currentHour * 60 + currentMin;

    const parseTimeToMinutes = (timeStr: string): number => {
      // e.g. "04:30 AM"
      const match = timeStr.match(/(\d+):(\d+)\s*(AM|PM)/i);
      if (!match) return 0;
      let hr = parseInt(match[1]);
      const mn = parseInt(match[2]);
      const ampm = match[3].toUpperCase();
      if (ampm === "PM" && hr < 12) hr += 12;
      if (ampm === "AM" && hr === 12) hr = 0;
      return hr * 60 + mn;
    };

    for (const item of schedule) {
      const parts = item.time.split("-").map((p) => p.trim());
      if (parts.length === 2) {
        const startMins = parseTimeToMinutes(parts[0]);
        let endMins = parseTimeToMinutes(parts[1]);
        
        // Handle overlap across midnight (e.g. 11:45 PM - 12:00 AM / 12:30 AM)
        if (endMins < startMins) {
          endMins += 24 * 60;
        }

        let adjustedCurrentMins = currentTotalMins;
        if (currentTotalMins < startMins && endMins >= 24 * 60) {
          adjustedCurrentMins += 24 * 60;
        }

        if (adjustedCurrentMins >= startMins && adjustedCurrentMins < endMins) {
          return item;
        }
      }
    }
    return null;
  };

  const activeTask = getActiveTask();
  const countdownFormatted = formatCountdown(spineSecondsLeft);

  const currentQuote: Quote = MOTIVATIONAL_QUOTES[quoteIndex];

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {/* CARD A: Current Focus */}
      <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
        {/* Breathing Halo Backlight */}
        <div className="absolute -top-16 -left-16 h-40 w-40 rounded-full bg-emerald-500/10 blur-3xl animate-pulse"></div>

        <div className="relative space-y-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center space-x-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 text-[10px] font-bold text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>{translations.currentFocus}</span>
            </span>
            <div className="font-mono text-xs font-bold text-slate-400 flex items-center space-x-1 bg-slate-950 px-2 py-1 rounded-lg border border-slate-850">
              <Clock className="h-3 w-3 text-slate-500" />
              <span>
                {currentTime.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit",
                })}
              </span>
            </div>
          </div>

          <div className="space-y-2 py-2">
            {activeTask ? (
              <div className="space-y-2">
                <span className="font-mono text-xs font-semibold text-indigo-400">
                  {activeTask.time}
                </span>
                <h4 className="font-sans text-lg font-extrabold text-white leading-snug tracking-tight">
                  {activeTask.title}
                </h4>
                <div className="inline-flex items-center rounded-full bg-slate-950 border border-slate-800 px-2 py-0.5 text-[9px] font-bold text-slate-400 capitalize">
                  {translations[`cat_${activeTask.category}`]}
                </div>
              </div>
            ) : (
              <div className="space-y-1">
                <h4 className="font-sans text-base font-bold text-slate-400">
                  {translations.noActiveTask}
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  {language === "en"
                    ? "Schedule index indicates rest or transitional recovery slot."
                    : language === "bn"
                    ? "শিডিউল সূচক বিশ্রাম বা অবস্থান্তরকালীন পুনরুদ্ধার নির্দেশ করে।"
                    : "スケジュールは現在休息または移行期間を指しています。"}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Halo Breathing Indicator bar */}
        <div className="relative mt-4 pt-4 border-t border-slate-850 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              {translations.activeProgress}
            </span>
          </div>
          <div className="text-[10px] font-mono text-slate-500 font-bold">
            UTC {currentTime.getUTCHours().toString().padStart(2, "0")}:
            {currentTime.getUTCMinutes().toString().padStart(2, "0")}
          </div>
        </div>
      </div>

      {/* CARD B: Spine Alert */}
      <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
        <div className="absolute -top-16 -left-16 h-40 w-40 rounded-full bg-indigo-500/10 blur-3xl"></div>

        <div className="relative space-y-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center space-x-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 text-[10px] font-bold text-indigo-400">
              <Activity className="h-3 w-3" />
              <span>{translations.spineAlertTitle}</span>
            </span>
            <button
              onClick={handleResetSpineTimer}
              className="rounded-lg bg-slate-950 p-1.5 border border-slate-850 hover:bg-slate-900 text-slate-400 hover:text-white transition-colors"
              title="Reset 45m Spire Alarm"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="py-2 text-center">
            {spineSecondsLeft > 0 ? (
              <div className="flex items-baseline justify-center space-x-1 font-mono">
                <span className="text-4xl font-black text-white leading-none">
                  {countdownFormatted.minutes}
                </span>
                <span className="text-sm font-bold text-slate-400 uppercase mr-1">m</span>
                <span className="text-4xl font-black text-white leading-none">
                  {countdownFormatted.seconds}
                </span>
                <span className="text-sm font-bold text-slate-400 uppercase">s</span>
              </div>
            ) : (
              <div className="rounded-xl bg-red-500/10 border border-red-500/20 p-2 text-red-400">
                <AlertCircle className="mx-auto h-5 w-5 mb-1" />
                <p className="text-[10px] font-bold uppercase tracking-wider leading-relaxed">
                  {translations.restNow}
                </p>
              </div>
            )}
            <p className="text-[10px] text-slate-400 font-medium mt-2">
              {translations.nextSessionIn}
            </p>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-850 flex items-center justify-between">
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
            {translations.nextSpineRest}
          </span>
          <span className="flex h-2 w-2 rounded-full bg-indigo-500"></span>
        </div>
      </div>

      {/* CARD C: Motivation Hub */}
      <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
        <div className="absolute -top-16 -left-16 h-40 w-40 rounded-full bg-amber-500/10 blur-3xl animate-pulse"></div>

        <div className="relative space-y-3 flex-1 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="flex items-center space-x-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 text-[10px] font-bold text-amber-400">
              <Sparkles className="h-3 w-3" />
              <span>{translations.motivationHubTitle}</span>
            </span>
            <div className="flex items-center space-x-1">
              <button
                onClick={() =>
                  setQuoteIndex(
                    (prev) => (prev - 1 + MOTIVATIONAL_QUOTES.length) % MOTIVATIONAL_QUOTES.length
                  )
                }
                className="rounded-md bg-slate-950 p-1 border border-slate-850 text-slate-500 hover:text-white hover:bg-slate-900 transition-colors"
              >
                <ChevronLeft className="h-3 w-3" />
              </button>
              <button
                onClick={() =>
                  setQuoteIndex((prev) => (prev + 1) % MOTIVATIONAL_QUOTES.length)
                }
                className="rounded-md bg-slate-950 p-1 border border-slate-850 text-slate-500 hover:text-white hover:bg-slate-900 transition-colors"
              >
                <ChevronRight className="h-3 w-3" />
              </button>
            </div>
          </div>

          <div className="py-2 flex-1 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuote.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-2"
              >
                <p className="text-xs font-semibold leading-relaxed text-slate-200 select-text font-serif italic">
                  "{currentQuote.text[language] || currentQuote.text.en}"
                </p>
                <p className="text-[10px] font-bold text-slate-400 text-right uppercase tracking-wider">
                  — {currentQuote.source[language] || currentQuote.source.en}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-850 flex items-center justify-between">
          <span className="text-[9px] font-bold tracking-widest text-slate-500 uppercase">
            KAIZEN STUDY MINDSET
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400"></span>
        </div>
      </div>
    </div>
  );
};
