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
  Play,
  Pause,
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

  // Spine Alert Countdown (Work-Rest persistent loop)
  const [spineTimerMode, setSpineTimerMode] = useState<"work" | "rest">(() => {
    const saved = localStorage.getItem("spine_timer_mode");
    return (saved === "work" || saved === "rest") ? saved : "work";
  });

  const [restDuration, setRestDuration] = useState<number>(() => {
    const saved = localStorage.getItem("spine_rest_duration");
    if (saved !== null) {
      const mins = parseInt(saved, 10);
      return mins === 10 ? 10 : 5;
    }
    return 5;
  });

  const [isSpineTimerActive, setIsSpineTimerActive] = useState<boolean>(() => {
    const saved = localStorage.getItem("is_spine_timer_active");
    return saved !== null ? saved === "true" : true;
  });

  const [spineSecondsLeft, setSpineSecondsLeft] = useState<number>(() => {
    const savedSecondsStr = localStorage.getItem("spine_seconds_left");
    const lastTimestampStr = localStorage.getItem("spine_last_timestamp");
    const savedActive = localStorage.getItem("is_spine_timer_active") !== "false";

    let secs = 45 * 60;
    if (savedSecondsStr !== null) {
      const parsedSecs = parseInt(savedSecondsStr, 10);
      if (!isNaN(parsedSecs)) {
        secs = parsedSecs;
      }
    }

    if (savedActive && lastTimestampStr !== null) {
      const lastTime = parseInt(lastTimestampStr, 10);
      if (!isNaN(lastTime)) {
        const now = Date.now();
        const elapsedSecs = Math.floor((now - lastTime) / 1000);
        if (elapsedSecs > 0) {
          secs = Math.max(0, secs - elapsedSecs);
        }
      }
    }
    return secs;
  });

  // Update Clock every second
  useEffect(() => {
    const clockTimer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(clockTimer);
  }, []);

  // Sync state variables with localStorage
  useEffect(() => {
    localStorage.setItem("spine_seconds_left", spineSecondsLeft.toString());
    localStorage.setItem("spine_last_timestamp", Date.now().toString());
  }, [spineSecondsLeft]);

  useEffect(() => {
    localStorage.setItem("spine_timer_mode", spineTimerMode);
  }, [spineTimerMode]);

  useEffect(() => {
    localStorage.setItem("is_spine_timer_active", String(isSpineTimerActive));
  }, [isSpineTimerActive]);

  useEffect(() => {
    localStorage.setItem("spine_rest_duration", restDuration.toString());
  }, [restDuration]);

  // Audio feedback transition synthesizer
  const playTransitionChime = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const audioCtx = new AudioContextClass();
      
      // Unlock AudioContext if suspended
      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }

      // 1. First, try to play a beautiful soft bell sound from an online URL
      const bellAudio = new Audio("https://assets.mixkit.co/active_storage/sfx/2568/2568-84.wav");
      bellAudio.volume = 0.65;
      bellAudio.play().then(() => {
        console.log("Beautiful online bell played successfully!");
      }).catch((err) => {
        console.log("Online audio blocked/failed, playing rich synthetic meditation bell:", err);
        
        // 2. Play our super lush, beautiful synthetic bell chord fallback
        // Ethereal Zen Bell Chord: C5 (523.25), G5 (783.99), C6 (1046.50), E6 (1318.51)
        const freqs = [523.25, 783.99, 1046.50, 1318.51];
        const now = audioCtx.currentTime;
        
        freqs.forEach((freq, idx) => {
          const oscNode = audioCtx.createOscillator();
          const gainNode = audioCtx.createGain();
          
          // Use triangle/sine mix for warmth and realistic metallic harmonics
          oscNode.type = idx % 2 === 0 ? "sine" : "triangle";
          oscNode.frequency.setValueAtTime(freq, now + idx * 0.05);
          
          // Gentle attack rise, beautiful long slow decay
          gainNode.gain.setValueAtTime(0, now + idx * 0.05);
          gainNode.gain.linearRampToValueAtTime(0.08, now + idx * 0.05 + 0.08);
          gainNode.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.05 + 2.5); // long 2.5s decay!
          
          oscNode.connect(gainNode);
          gainNode.connect(audioCtx.destination);
          
          oscNode.start(now + idx * 0.05);
          oscNode.stop(now + idx * 0.05 + 2.6);
        });
      });
    } catch (e) {
      console.log("Audio alert ignored:", e);
    }
  };

  // Main countdown timer ticker
  useEffect(() => {
    let timer: any = null;
    if (isSpineTimerActive) {
      timer = setInterval(() => {
        setSpineSecondsLeft((prev) => {
          if (prev <= 1) {
            return 0; // Trigger transition state
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isSpineTimerActive]);

  // Automatic Work-Rest looping state transition when count reaches 0
  useEffect(() => {
    if (spineSecondsLeft === 0) {
      playTransitionChime();
      if (spineTimerMode === "work") {
        setSpineTimerMode("rest");
        setSpineSecondsLeft(restDuration * 60);
        setIsSpineTimerActive(true);
      } else {
        setSpineTimerMode("work");
        setSpineSecondsLeft(45 * 60);
        setIsSpineTimerActive(true);
      }
    }
  }, [spineSecondsLeft, spineTimerMode, restDuration]);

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
    if (spineTimerMode === "work") {
      setSpineSecondsLeft(45 * 60);
    } else {
      setSpineSecondsLeft(restDuration * 60);
    }
    setIsSpineTimerActive(true);
  };

  // Time conversion & matching logic
  const getActiveTasks = (): ScheduleItem[] => {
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

    const activeList: ScheduleItem[] = [];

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
          activeList.push(item);
        }
      }
    }
    return activeList;
  };

  const getSimultaneousOverlapMinutes = (tasks: ScheduleItem[]): number => {
    if (tasks.length < 2) return 0;
    
    const parseTimeToMinutes = (timeStr: string): number => {
      const match = timeStr.match(/(\d+):(\d+)\s*(AM|PM)/i);
      if (!match) return 0;
      let hr = parseInt(match[1]);
      const mn = parseInt(match[2]);
      const ampm = match[3].toUpperCase();
      if (ampm === "PM" && hr < 12) hr += 12;
      if (ampm === "AM" && hr === 12) hr = 0;
      return hr * 60 + mn;
    };

    let maxStart = -1;
    let minEnd = 99999;

    for (const t of tasks) {
      const parts = t.time.split("-").map(p => p.trim());
      if (parts.length === 2) {
        const start = parseTimeToMinutes(parts[0]);
        let end = parseTimeToMinutes(parts[1]);
        if (end < start) end += 24 * 60;
        
        if (start > maxStart) maxStart = start;
        if (end < minEnd) minEnd = end;
      }
    }

    if (maxStart < minEnd) {
      return minEnd - maxStart;
    }
    return 0;
  };

  const activeTasks = getActiveTasks();
  const activeTask = activeTasks[0] || null;

  // Active task tracker to reset timer ONLY when switching to a NEW task
  useEffect(() => {
    if (activeTask) {
      const savedTaskId = localStorage.getItem("spine_active_task_id");
      if (savedTaskId !== activeTask.id) {
        // New task started! Reset timer dynamically to match a fresh session
        localStorage.setItem("spine_active_task_id", activeTask.id);
        setSpineTimerMode("work");
        setSpineSecondsLeft(45 * 60);
        setIsSpineTimerActive(true);
      }
    }
  }, [activeTask?.id]);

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
            {activeTasks.length > 1 ? (
              <div className="space-y-3">
                {/* Multitasking header */}
                <div className="flex items-center space-x-1.5 text-amber-400 animate-pulse">
                  <span className="text-xs font-bold font-mono">
                    ⚠️ {language === "bn" ? "মাল্টিটাস্কিং সক্রিয়" : language === "ja" ? "マルチタスク進行中" : "Multitasking Active"}
                  </span>
                </div>
                
                {/* Overlap time display */}
                {(() => {
                  const overlapMins = getSimultaneousOverlapMinutes(activeTasks);
                  if (overlapMins > 0) {
                    return (
                      <p className="text-[10px] font-mono font-bold text-slate-300 bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/20 inline-block">
                        {language === "bn"
                          ? `যুগপৎ ওভারল্যাপ সময়: ${overlapMins} মিনিট`
                          : language === "ja"
                          ? `同時重複時間: ${overlapMins}分`
                          : `Simultaneous Overlap: ${overlapMins} mins`}
                      </p>
                    );
                  }
                  return null;
                })()}

                {/* List of active tasks */}
                <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1">
                  {activeTasks.map((task) => (
                    <div key={task.id} className="border-l-2 border-indigo-500 pl-2.5 py-0.5 space-y-0.5">
                      <span className="font-mono text-[10px] text-indigo-400 block font-semibold">
                        {task.time}
                      </span>
                      <h5 className="font-sans text-xs font-bold text-white leading-tight">
                        {task.title}
                      </h5>
                      <span className="inline-block rounded-full bg-slate-950 border border-slate-800 px-1.5 py-0.2 text-[8px] text-slate-400 capitalize font-medium">
                        {translations[`cat_${task.category}`] || task.category}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : activeTasks.length === 1 ? (
              <div className="space-y-2">
                <span className="font-mono text-xs font-semibold text-indigo-400">
                  {activeTasks[0].time}
                </span>
                <h4 className="font-sans text-lg font-extrabold text-white leading-snug tracking-tight">
                  {activeTasks[0].title}
                </h4>
                <div className="inline-flex items-center rounded-full bg-slate-950 border border-slate-800 px-2 py-0.5 text-[9px] font-bold text-slate-400 capitalize">
                  {translations[`cat_${activeTasks[0].category}`]}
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
      <div className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border transition-all duration-300 p-6 shadow-xl ${
        spineTimerMode === "rest"
          ? "border-emerald-500/40 bg-gradient-to-b from-slate-900 to-emerald-950/20"
          : "border-slate-800 bg-slate-900"
      }`}>
        {/* Dynamic Backlight color */}
        <div className={`absolute -top-16 -left-16 h-40 w-40 rounded-full blur-3xl transition-all duration-300 ${
          spineTimerMode === "rest" ? "bg-emerald-500/10" : "bg-indigo-500/10"
        }`}></div>

        <div className="relative space-y-4">
          <div className="flex items-center justify-between">
            <span className={`flex items-center space-x-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold border transition-all ${
              spineTimerMode === "rest"
                ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400 animate-pulse"
                : "bg-indigo-500/10 border-indigo-500/20 text-indigo-400"
            }`}>
              <Activity className="h-3 w-3" />
              <span>
                {spineTimerMode === "work"
                  ? (language === "bn" ? "পড়াশোনা সেশন (Work)" : language === "ja" ? "勉強セッション (Work)" : "Study Session (Work)")
                  : (language === "bn" ? "মেরুদণ্ড বিশ্রামের সময় (Rest)" : language === "ja" ? "脊椎休息時間 (Rest)" : "Spine Rest time (Rest)")}
              </span>
            </span>

            {/* Controls Bar */}
            <div className="flex items-center space-x-1.5">
              {/* Play / Pause Toggle */}
              <button
                onClick={() => setIsSpineTimerActive(!isSpineTimerActive)}
                className="rounded-lg bg-slate-950 p-1.5 border border-slate-850 hover:bg-slate-900 text-slate-400 hover:text-white transition-colors cursor-pointer"
                title={isSpineTimerActive ? "Pause countdown" : "Resume countdown"}
              >
                {isSpineTimerActive ? <Pause className="h-3.5 w-3.5 text-indigo-400" /> : <Play className="h-3.5 w-3.5 text-emerald-400 animate-pulse" />}
              </button>

              {/* Reset Button */}
              <button
                onClick={handleResetSpineTimer}
                className="rounded-lg bg-slate-950 p-1.5 border border-slate-850 hover:bg-slate-900 text-slate-400 hover:text-white transition-colors cursor-pointer"
                title="Reset current session timer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="py-2 text-center space-y-2">
            {/* Countdown digits */}
            <div className="flex items-baseline justify-center space-x-1 font-mono">
              <span className={`text-4xl font-black leading-none transition-colors ${
                spineTimerMode === "rest" ? "text-emerald-400 animate-pulse" : "text-white"
              }`}>
                {countdownFormatted.minutes}
              </span>
              <span className="text-sm font-bold text-slate-500 uppercase mr-1">m</span>
              <span className={`text-4xl font-black leading-none transition-colors ${
                spineTimerMode === "rest" ? "text-emerald-400 animate-pulse" : "text-white"
              }`}>
                {countdownFormatted.seconds}
              </span>
              <span className="text-sm font-bold text-slate-500 uppercase">s</span>
            </div>

            {/* Rest duration selection for "Rest" configuration */}
            <div className="flex items-center justify-center space-x-2 pt-1">
              <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">
                {language === "bn" ? "বিশ্রাম কাল:" : language === "ja" ? "休憩期間:" : "Rest Length:"}
              </span>
              <div className="flex items-center bg-slate-950 px-1.5 py-0.5 rounded border border-slate-850">
                <button
                  onClick={() => {
                    setRestDuration(5);
                    if (spineTimerMode === "rest") {
                      setSpineSecondsLeft(5 * 60);
                    }
                  }}
                  className={`px-1.5 py-0.2 text-[8px] font-mono font-bold rounded transition-all cursor-pointer ${
                    restDuration === 5
                      ? "bg-indigo-600 text-white font-black"
                      : "text-slate-500 hover:text-slate-300"
                  }`}
                >
                  5m
                </button>
                <button
                  onClick={() => {
                    setRestDuration(10);
                    if (spineTimerMode === "rest") {
                      setSpineSecondsLeft(10 * 60);
                    }
                  }}
                  className={`px-1.5 py-0.2 text-[8px] font-mono font-bold rounded transition-all cursor-pointer ${
                    restDuration === 10
                      ? "bg-indigo-600 text-white font-black"
                      : "text-slate-500 hover:text-slate-300"
                  }`}
                >
                  10m
                </button>
              </div>
            </div>

            {/* Instruction description */}
            <p className="text-[10px] text-slate-400 font-medium leading-normal max-w-[200px] mx-auto">
              {spineTimerMode === "work"
                ? (language === "bn" ? "বিশ্রামের আগে ৪৫ মিনিট ফোকাস রাখুন" : language === "ja" ? "休息前に45分間集中します" : "Focus for 45m before resting")
                : (language === "bn" ? "মেরুদণ্ডের শিথিলকরণ - সোজা হয়ে শুয়ে পড়ুন বা স্ট্রেচিং করুন!" : language === "ja" ? "脊椎減圧 - 横になるかストレッチをしてください！" : "Spine Decompression - Lie flat or stretch!")}
            </p>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-850 flex items-center justify-between">
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
            {spineTimerMode === "work"
              ? (language === "bn" ? `পরবর্তী বিশ্রাম: ${restDuration} মিনিট` : language === "ja" ? `次の休息: ${restDuration}分` : `Next Rest: ${restDuration}m`)
              : (language === "bn" ? "পরবর্তী কাজ: ৪৫ মিনিট" : language === "ja" ? "次の作業: 45分" : "Next Focus: 45m")}
          </span>
          <span className={`flex h-2 w-2 rounded-full transition-all duration-300 ${
            spineTimerMode === "rest" ? "bg-emerald-400 animate-ping" : "bg-indigo-500"
          }`}></span>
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
