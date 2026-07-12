import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { ScheduleItem, Language } from "../types";
import { 
  X, Minimize2, Maximize2, Move, Bell, BellOff, Volume2, 
  Activity, Clock, ChevronRight, CheckCircle, Sparkles, Pin
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FloatingAssistantProps {
  schedule: ScheduleItem[];
  language: Language;
  translations: any;
}

export const FloatingAssistant: React.FC<FloatingAssistantProps> = ({
  schedule,
  language,
  translations,
}) => {
  // State for Widget Visibility
  const [isOpen, setIsOpen] = useState<boolean>(() => {
    const saved = localStorage.getItem("boss_pip_open");
    return saved !== null ? saved === "true" : true;
  });

  const [isMinimized, setIsMinimized] = useState<boolean>(() => {
    const saved = localStorage.getItem("boss_pip_minimized");
    return saved === "true";
  });

  // State for Drag and Drop position
  const [position, setPosition] = useState<{ x: number; y: number }>(() => {
    const saved = localStorage.getItem("boss_pip_position");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    // Default: bottom right area of the screen
    return { x: window.innerWidth - 360, y: window.innerHeight - 300 };
  });

  // State for custom resize width and height
  const [size, setSize] = useState<{ width: number; height: number }>(() => {
    const saved = localStorage.getItem("boss_pip_size");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return { width: 330, height: 230 };
  });

  // State for Notifications enabled
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(() => {
    const saved = localStorage.getItem("boss_notifications_enabled");
    return saved !== null ? saved === "true" : true;
  });

  // Real-time states
  const [currentTime, setCurrentTime] = useState<Date>(new Date());

  // Time formatting helper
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

  // Live matching logic
  const getActiveAndNextTask = () => {
    const currentHour = currentTime.getHours();
    const currentMin = currentTime.getMinutes();
    const currentTotalMins = currentHour * 60 + currentMin;

    let active: ScheduleItem | null = null;
    let next: ScheduleItem | null = null;
    let minTimeDiff = Infinity;
    let minsLeft = 0;

    for (const item of schedule) {
      const parts = item.time.split("-").map((p) => p.trim());
      if (parts.length === 2) {
        const startMins = parseTimeToMinutes(parts[0]);
        let endMins = parseTimeToMinutes(parts[1]);

        // Midnight boundary handle
        if (endMins < startMins) {
          endMins += 24 * 60;
        }

        let adjustedCurrentMins = currentTotalMins;
        if (currentTotalMins < startMins && endMins >= 24 * 60) {
          adjustedCurrentMins += 24 * 60;
        }

        if (adjustedCurrentMins >= startMins && adjustedCurrentMins < endMins) {
          active = item;
          minsLeft = endMins - adjustedCurrentMins;
        } else {
          // Calculate time gap to start
          let gap = startMins - currentTotalMins;
          if (gap < 0) {
            gap += 24 * 60; // Next day
          }
          if (gap < minTimeDiff) {
            minTimeDiff = gap;
            next = item;
          }
        }
      }
    }

    return { active, next, minsLeft, minTimeDiff };
  };

  const { active: activeTask, next: nextTask, minsLeft, minTimeDiff } = getActiveAndNextTask();

  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const [isResizing, setIsResizing] = useState(false);
  const [resizeStart, setResizeStart] = useState({ clientX: 0, clientY: 0, startWidth: 330, startHeight: 230 });

  const [lastNotifiedTask, setLastNotifiedTask] = useState<string | null>(null);

  // High-performance Alarm States & Refs
  const [isAlarmPlaying, setIsAlarmPlaying] = useState<boolean>(false);
  const alarmIntervalRef = useRef<any>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Picture-in-Picture (PiP) Window States & Refs
  const [pipActive, setPipActive] = useState<boolean>(false);
  const pipWindowRef = useRef<Window | null>(null);
  const pipRootRef = useRef<any>(null);

  const startLoudAlarm = () => {
    if (!notificationsEnabled) return;
    setIsAlarmPlaying(true);

    try {
      // Clean up any old running alarm
      if (alarmIntervalRef.current) clearInterval(alarmIntervalRef.current);
      if (audioCtxRef.current) {
        try {
          if (audioCtxRef.current.state !== "closed") {
            audioCtxRef.current.close().catch(() => {});
          }
        } catch (e) {}
        audioCtxRef.current = null;
      }

      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const audioCtx = new AudioContextClass();
      audioCtxRef.current = audioCtx;

      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }

      // Play a gorgeous, peaceful bell arpeggio cascade
      let count = 0;
      const playPulse = () => {
        if (count >= 12) { // Stop after 12 cycles (~36 seconds)
          stopLoudAlarm();
          return;
        }

        const playBeautifulBell = (delay: number, frequency: number, duration: number, volume: number) => {
          if (!audioCtxRef.current || audioCtxRef.current.state === "closed") return;
          const ctx = audioCtxRef.current;

          // Resume if suspended
          if (ctx.state === "suspended") {
            ctx.resume();
          }

          const osc1 = ctx.createOscillator();
          const osc2 = ctx.createOscillator();
          const gainNode = ctx.createGain();

          osc1.type = "triangle"; // Warm primary tone
          osc1.frequency.setValueAtTime(frequency, ctx.currentTime + delay);

          osc2.type = "sine"; // Sparkling overtone
          osc2.frequency.setValueAtTime(frequency * 2, ctx.currentTime + delay);

          gainNode.gain.setValueAtTime(0, ctx.currentTime + delay);
          gainNode.gain.linearRampToValueAtTime(volume, ctx.currentTime + delay + 0.015);
          gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + duration);

          osc1.connect(gainNode);
          osc2.connect(gainNode);

          const filter = ctx.createBiquadFilter();
          filter.type = "lowpass";
          filter.frequency.setValueAtTime(frequency * 3.5, ctx.currentTime + delay);

          gainNode.connect(filter);
          filter.connect(ctx.destination);

          osc1.start(ctx.currentTime + delay);
          osc1.stop(ctx.currentTime + delay + duration + 0.1);

          osc2.start(ctx.currentTime + delay);
          osc2.stop(ctx.currentTime + delay + duration + 0.1);
        };

        // Elegant bell arpeggio cascade melody: E5 -> B5 -> C6 -> E6 -> G5
        playBeautifulBell(0.0, 659.25, 1.8, 0.12);   // E5 (659.25 Hz)
        playBeautifulBell(0.2, 987.77, 1.8, 0.10);   // B5 (987.77 Hz)
        playBeautifulBell(0.4, 1046.50, 2.0, 0.12);  // C6 (1046.50 Hz)
        playBeautifulBell(0.6, 1318.51, 2.2, 0.08);  // E6 (1318.51 Hz)
        playBeautifulBell(0.9, 783.99, 1.8, 0.10);   // G5 (783.99 Hz)

        count++;
      };

      playPulse();
      alarmIntervalRef.current = setInterval(playPulse, 3000); // Trigger melody every 3 seconds
    } catch (e) {
      console.warn("Could not start loud alarm:", e);
    }
  };

  const stopLoudAlarm = () => {
    setIsAlarmPlaying(false);
    if (alarmIntervalRef.current) {
      clearInterval(alarmIntervalRef.current);
      alarmIntervalRef.current = null;
    }
    if (audioCtxRef.current) {
      try {
        if (audioCtxRef.current.state !== "closed") {
          audioCtxRef.current.close().catch(() => {});
        }
      } catch (e) { /* ignore */ }
      audioCtxRef.current = null;
    }
  };

  const handleLaunchPip = async () => {
    if (!("documentPictureInPicture" in window)) {
      alert(
        language === "bn" 
          ? "আপনার ব্রাউজারটি Document Picture-in-Picture API সমর্থন করে না। অনুগ্রহ করে গুগল ক্রোম, মাইক্রোসফট এজ বা অন্য কোনো আধুনিক ক্রোমিয়াম ব্রাউজার ব্যবহার করুন।"
          : "Your browser does not support Document Picture-in-Picture API. Please use Google Chrome or Microsoft Edge on desktop."
      );
      return;
    }

    try {
      if (pipWindowRef.current) {
        pipWindowRef.current.close();
        return;
      }

      const pipWindow = await (window as any).documentPictureInPicture.requestWindow({
        width: 340,
        height: 265,
      });

      pipWindowRef.current = pipWindow;
      setPipActive(true);

      // Copy stylesheets
      [...document.styleSheets].forEach((styleSheet) => {
        try {
          const cssRules = [...styleSheet.cssRules].map((rule) => rule.cssText).join("");
          const style = pipWindow.document.createElement("style");
          style.textContent = cssRules;
          pipWindow.document.head.appendChild(style);
        } catch (e) {
          if (styleSheet.href) {
            const link = pipWindow.document.createElement("link");
            link.rel = "stylesheet";
            link.href = styleSheet.href;
            pipWindow.document.head.appendChild(link);
          }
        }
      });

      // Add container for react
      const pipRootDiv = pipWindow.document.createElement("div");
      pipRootDiv.id = "pip-root";
      pipWindow.document.body.appendChild(pipRootDiv);
      pipWindow.document.body.style.margin = "0";
      pipWindow.document.body.style.backgroundColor = "#090d16"; // Slate 950

      const root = createRoot(pipRootDiv);
      pipRootRef.current = root;

      pipWindow.addEventListener("pagehide", () => {
        setPipActive(false);
        pipWindowRef.current = null;
        pipRootRef.current = null;
      });

      renderPipContent(root);
    } catch (err) {
      console.error("Failed to open Document PiP window:", err);
    }
  };

  const renderPipContent = (rootInstance = pipRootRef.current) => {
    if (!rootInstance) return;

    rootInstance.render(
      <div 
        className="p-4 flex flex-col justify-between h-full text-slate-100 font-sans select-none" 
        style={{ 
          height: "100vh", 
          boxSizing: "border-box",
          backgroundColor: "#090d16",
          backgroundImage: "radial-gradient(at top, #1e1b4b 0px, transparent 65%)",
          fontFamily: "Inter, system-ui, sans-serif"
        }}
      >
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <div className="flex items-center space-x-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-slate-400">
              {language === "bn" ? "টাস্ক ট্র্যাকার (PiP)" : "Task Tracker (PiP)"}
            </span>
          </div>
          <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
            {currentTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </span>
        </div>

        <div className="my-3 flex-1 flex flex-col justify-center text-left">
          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
            {language === "bn" ? "চলতি ফোকাস (Active Focus)" : "Active Objective"}
          </span>
          {activeTask ? (
            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-mono font-semibold text-indigo-400 bg-indigo-950/50 px-1.5 py-0.5 rounded border border-indigo-900/30">
                  {activeTask.time}
                </span>
                <span className="text-[10px] font-mono text-emerald-400 font-black animate-pulse">
                  {minsLeft}m {language === "bn" ? "বাকি" : "left"}
                </span>
              </div>
              <h4 className="text-xs font-black text-white leading-snug line-clamp-2">{activeTask.title}</h4>
            </div>
          ) : (
            <div className="p-3 rounded-xl bg-slate-950/40 border border-slate-800/40 border-dashed text-center">
              <span className="text-xs text-slate-500 italic">{translations.noActiveTask}</span>
            </div>
          )}
        </div>

        {nextTask && (
          <div className="mb-3 text-left">
            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              {language === "bn" ? "পরবর্তী কাজ (Up Next)" : "Next Up"}
            </span>
            <div className="px-2.5 py-1.5 rounded-lg bg-slate-950/20 border border-slate-800/50 flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-300 truncate max-w-[190px]">{nextTask.title}</span>
              <span className="text-[9px] font-mono text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-1.5 py-0.2 rounded font-bold">+{minTimeDiff}m</span>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-2.5 border-t border-slate-800">
          {isAlarmPlaying ? (
            <button
              onClick={() => {
                stopLoudAlarm();
                setTimeout(() => renderPipContent(), 50);
              }}
              className="w-full py-2 rounded-xl bg-rose-600 text-white font-black text-xs animate-bounce shadow-lg shadow-rose-600/30 flex items-center justify-center space-x-1 cursor-pointer"
              style={{ border: "none" }}
            >
              <span>🔔 {language === "bn" ? "অ্যালার্ম বন্ধ করুন" : "Silence Alarm"}</span>
            </button>
          ) : (
            <div className="flex items-center justify-between w-full">
              <span className="text-[9px] text-slate-500 font-mono italic">
                {language === "bn" ? "অনান্য অ্যাপের ওপরে ভাসমান থাকবে" : "Always floats on top of screen"}
              </span>
              <button
                onClick={() => {
                  if (pipWindowRef.current) {
                    pipWindowRef.current.close();
                  }
                }}
                className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[10px] font-bold text-slate-300 cursor-pointer"
                style={{ border: "none" }}
              >
                {language === "bn" ? "বন্ধ" : "Close PiP"}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  useEffect(() => {
    if (pipActive && pipRootRef.current) {
      renderPipContent();
    }
  }, [currentTime, activeTask, nextTask, minsLeft, isAlarmPlaying, pipActive, language]);

  useEffect(() => {
    return () => {
      if (pipWindowRef.current) {
        pipWindowRef.current.close();
      }
      if (alarmIntervalRef.current) {
        clearInterval(alarmIntervalRef.current);
      }
      if (audioCtxRef.current) {
        try {
          if (audioCtxRef.current.state !== "closed") {
            audioCtxRef.current.close().catch(() => {});
          }
        } catch (e) { /* ignore */ }
      }
    };
  }, []);

  // Helpers successfully declared above

  // Keep localStorage updated
  useEffect(() => {
    localStorage.setItem("boss_pip_open", String(isOpen));
  }, [isOpen]);

  useEffect(() => {
    localStorage.setItem("boss_pip_minimized", String(isMinimized));
  }, [isMinimized]);

  useEffect(() => {
    localStorage.setItem("boss_pip_position", JSON.stringify(position));
  }, [position]);

  useEffect(() => {
    localStorage.setItem("boss_pip_size", JSON.stringify(size));
  }, [size]);

  useEffect(() => {
    localStorage.setItem("boss_notifications_enabled", String(notificationsEnabled));
  }, [notificationsEnabled]);

  // Handle system clock and background notifications trigger
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Auto-unlock audio context on first user gesture
    const unlockAudio = () => {
      try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = new AudioContextClass();
        if (ctx.state === "suspended") {
          ctx.resume();
        }
        // play a silent node to warm up
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.0001, ctx.currentTime);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.01);
      } catch (e) {
        console.log("Audio warm up ignored:", e);
      }
      window.removeEventListener("click", unlockAudio);
      window.removeEventListener("touchstart", unlockAudio);
    };
    window.addEventListener("click", unlockAudio);
    window.addEventListener("touchstart", unlockAudio);

    return () => {
      clearInterval(interval);
      window.removeEventListener("click", unlockAudio);
      window.removeEventListener("touchstart", unlockAudio);
    };
  }, []);

  // Web Audio API custom synthesizer chime
  const playNotificationChime = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      
      osc.type = "sine";
      // Arpeggio chime
      osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
      osc.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.12); // E5
      osc.frequency.setValueAtTime(783.99, audioCtx.currentTime + 0.24); // G5
      osc.frequency.setValueAtTime(1046.50, audioCtx.currentTime + 0.36); // C6
      
      gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.8);
      
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      
      osc.start();
      osc.stop(audioCtx.currentTime + 0.85);
    } catch (e) {
      console.warn("Web Audio chime could not play due to user interaction constraints:", e);
    }
  };

  // Browser system notifications logic
  useEffect(() => {
    if (!notificationsEnabled) return;

    if (activeTask && activeTask.id !== lastNotifiedTask) {
      setLastNotifiedTask(activeTask.id);
      startLoudAlarm();

      // Send HTML5 native notification
      if ("Notification" in window) {
        if (Notification.permission === "granted") {
          const title = language === "bn" ? "নতুন টাস্ক শুরু হয়েছে!" : "New Task Started!";
          const body = language === "bn" 
            ? `বর্তমান কাজ: ${activeTask.title}\nসময়সীমা: ${activeTask.time}`
            : `Current focus: ${activeTask.title}\nInterval: ${activeTask.time}`;
          
          new Notification(title, {
            body,
            icon: "/favicon.ico",
            tag: "task-notification",
            requireInteraction: false
          });
        } else if (Notification.permission !== "denied") {
          Notification.requestPermission();
        }
      }
    }
  }, [activeTask, notificationsEnabled, lastNotifiedTask, language]);

  // Detect background tab minimize behavior and trigger warning popup if tab is hidden
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && notificationsEnabled && activeTask) {
        // Send high-importance alarm notification on minimize
        if ("Notification" in window && Notification.permission === "granted") {
          const title = language === "bn" ? "রিমাইন্ডার: আপনার কাজ চলছে!" : "Reminder: Keep your Focus!";
          const body = language === "bn"
            ? `আপনি ব্রাউজার মিনিমাইজ করেছেন। বর্তমান কাজ: ${activeTask.title} (${minsLeft} মিনিট অবশিষ্ট)`
            : `You minimized the tab. Active task: ${activeTask.title} (${minsLeft}m remaining)`;
          
          new Notification(title, {
            body,
            icon: "/favicon.ico",
            tag: "minimize-warning"
          });
        }
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [activeTask, minsLeft, notificationsEnabled, language]);

  // Trigger permission request
  const requestNotificationPermission = () => {
    if ("Notification" in window) {
      Notification.requestPermission().then((permission) => {
        if (permission === "granted") {
          setNotificationsEnabled(true);
          playNotificationChime();
        } else {
          setNotificationsEnabled(false);
        }
      });
    }
  };

  // Drag and Drop Mouse Handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    // Avoid dragging when clicking on control buttons
    const target = e.target as HTMLElement;
    if (target.closest("button") || target.closest("input") || target.closest(".resize-handle")) return;

    setIsDragging(true);
    setDragOffset({
      x: e.clientX - position.x,
      y: e.clientY - position.y
    });
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const x = Math.max(10, Math.min(window.innerWidth - size.width - 10, e.clientX - dragOffset.x));
      const y = Math.max(10, Math.min(window.innerHeight - size.height - 10, e.clientY - dragOffset.y));
      setPosition({ x, y });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, dragOffset, size]);

  // Drag and Drop Touch Handlers for Mobile devices
  const handleTouchStart = (e: React.TouchEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest("button") || target.closest("input") || target.closest(".resize-handle")) return;

    if (e.touches.length > 0) {
      setIsDragging(true);
      const touch = e.touches[0];
      setDragOffset({
        x: touch.clientX - position.x,
        y: touch.clientY - position.y
      });
    }
  };

  useEffect(() => {
    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging || e.touches.length === 0) return;
      const touch = e.touches[0];
      const x = Math.max(10, Math.min(window.innerWidth - size.width - 10, touch.clientX - dragOffset.x));
      const y = Math.max(10, Math.min(window.innerHeight - size.height - 10, touch.clientY - dragOffset.y));
      setPosition({ x, y });
    };

    const handleTouchEnd = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener("touchmove", handleTouchMove, { passive: true });
      window.addEventListener("touchend", handleTouchEnd);
    }

    return () => {
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [isDragging, dragOffset, size]);

  // Resize Handler
  const handleResizeStart = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setIsResizing(true);
    setResizeStart({
      clientX: e.clientX,
      clientY: e.clientY,
      startWidth: size.width,
      startHeight: size.height
    });
  };

  useEffect(() => {
    const handleResizeMove = (e: MouseEvent) => {
      if (!isResizing) return;
      const deltaX = e.clientX - resizeStart.clientX;
      const deltaY = e.clientY - resizeStart.clientY;
      setSize({
        width: Math.max(280, Math.min(550, resizeStart.startWidth + deltaX)),
        height: Math.max(180, Math.min(400, resizeStart.startHeight + deltaY))
      });
    };

    const handleResizeEnd = () => {
      setIsResizing(false);
    };

    if (isResizing) {
      window.addEventListener("mousemove", handleResizeMove);
      window.addEventListener("mouseup", handleResizeEnd);
    }

    return () => {
      window.removeEventListener("mousemove", handleResizeMove);
      window.removeEventListener("mouseup", handleResizeEnd);
    };
  }, [isResizing, resizeStart]);

  if (!isOpen) {
    // If closed entirely, show a micro launch tab in the bottom right corner of the document
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 z-50 flex items-center space-x-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-500 transition-all border border-indigo-400/20 cursor-pointer"
        id="reopen-assistant-btn"
      >
        <Sparkles className="h-4 w-4 animate-pulse text-yellow-400" />
        <span>{language === "bn" ? "ফ্লোটিং অ্যাসিস্ট্যান্ট অন করুন" : "Enable Floating Assistant"}</span>
      </button>
    );
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      <AnimatePresence>
        {isMinimized ? (
          /* Minimized Badge View */
          <motion.button
            id="minimized-assistant-badge"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={() => setIsMinimized(false)}
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
            style={{ left: position.x, top: position.y }}
            className="absolute pointer-events-auto flex items-center justify-center h-12 w-12 rounded-full bg-slate-900 border-2 border-indigo-500 text-indigo-400 shadow-2xl cursor-pointer select-none hover:bg-slate-800 transition-colors"
            title="Double click or click to maximize"
          >
            <div className="relative">
              <Clock className="h-5 w-5 animate-spin-slow text-indigo-400" />
              <span className="absolute -top-1.5 -right-1.5 h-3 w-3 rounded-full bg-emerald-500 border border-slate-950 animate-ping" />
              <span className="absolute -top-1.5 -right-1.5 h-3 w-3 rounded-full bg-emerald-500 border border-slate-950" />
            </div>
          </motion.button>
        ) : (
          /* Main PiP / Draggable Dashboard Widget */
          <motion.div
            id="floating-assistant-panel"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            style={{ 
              left: position.x, 
              top: position.y,
              width: size.width,
              height: size.height
            }}
            className="absolute pointer-events-auto flex flex-col rounded-2xl bg-slate-900/90 backdrop-blur-md border border-slate-700/60 shadow-2xl shadow-slate-950/80 overflow-hidden select-none select-scrollbar text-left"
          >
            {/* Widget Title bar */}
            <div 
              onMouseDown={handleMouseDown}
              onTouchStart={handleTouchStart}
              className="flex items-center justify-between px-4 py-2 bg-slate-950/80 border-b border-slate-800/80 cursor-move text-slate-300"
            >
              <div className="flex items-center space-x-2">
                <Move className="h-3.5 w-3.5 text-indigo-400 cursor-move shrink-0" />
                <span className="text-[11px] font-bold font-mono tracking-wider uppercase text-slate-100 flex items-center space-x-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse" />
                  <span>{language === "bn" ? "ফ্লোটিং উইজেট" : "Focus Tracker"}</span>
                </span>
              </div>

              {/* Window controls */}
              <div className="flex items-center space-x-1.5">
                {/* Bell notification toggler */}
                <button
                  onClick={() => {
                    if (notificationsEnabled) {
                      setNotificationsEnabled(false);
                    } else {
                      requestNotificationPermission();
                    }
                  }}
                  className={`p-1 rounded hover:bg-slate-800 transition-colors ${notificationsEnabled ? "text-emerald-400" : "text-slate-500"}`}
                  title={notificationsEnabled ? "Disable system alerts" : "Enable system alerts"}
                >
                  {notificationsEnabled ? <Bell className="h-3 w-3" /> : <BellOff className="h-3 w-3" />}
                </button>

                {/* Sound test button */}
                <button
                  onClick={isAlarmPlaying ? stopLoudAlarm : startLoudAlarm}
                  className={`p-1 rounded hover:bg-slate-800 transition-colors ${isAlarmPlaying ? "text-rose-400 animate-bounce" : "text-slate-400 hover:text-slate-100"}`}
                  title={isAlarmPlaying ? "Stop Alarm" : "Test loud continuous alarm"}
                >
                  <Volume2 className="h-3 w-3" />
                </button>

                {/* Document PiP trigger button */}
                {"documentPictureInPicture" in window && (
                  <button
                    onClick={handleLaunchPip}
                    className={`p-1 rounded hover:bg-slate-800 transition-colors ${pipActive ? "text-indigo-400 animate-pulse" : "text-slate-400 hover:text-slate-100"}`}
                    title={pipActive ? "Close Always-on-Top Floating PiP Window" : "Launch Always-on-Top Floating PiP Window (ল্যাপটপের স্ক্রিনের ওপর ভাসমান রাখুন)"}
                  >
                    <Maximize2 className="h-3 w-3" />
                  </button>
                )}

                {/* Minimize button */}
                <button
                  onClick={() => setIsMinimized(true)}
                  className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-indigo-400 transition-colors"
                  title="Minimize to floating badge"
                >
                  <Minimize2 className="h-3 w-3" />
                </button>

                {/* Exit close button */}
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 transition-colors"
                  title="Exit widget"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            </div>

            {/* Widget Body */}
            <div className="flex-1 p-3.5 flex flex-col justify-between overflow-y-auto space-y-3">
              {/* Loud Alarm Active Alert */}
              {isAlarmPlaying && (
                <div className="p-3 rounded-xl bg-rose-500/25 border border-rose-500 text-white flex flex-col items-center space-y-2 animate-pulse">
                  <span className="text-[10px] font-black uppercase tracking-widest flex items-center space-x-1.5">
                    <span className="inline-block animate-bounce">🔔</span>
                    <span>{language === "bn" ? "অ্যালার্ম বাজছে!" : "ALARM ACTIVE!"}</span>
                  </span>
                  <button
                    onClick={stopLoudAlarm}
                    className="w-full py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-[10px] font-black tracking-wider transition-colors cursor-pointer border-none"
                  >
                    {language === "bn" ? "অ্যালার্ম বন্ধ করুন" : "SILENCE ALARM"}
                  </button>
                </div>
              )}

              {/* CURRENT ACTIVE TASK SECTION */}
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 flex items-center space-x-1">
                    <Activity className="h-3 w-3 text-emerald-400 animate-pulse" />
                    <span>{language === "bn" ? "চলতি কাজ (Active Task)" : "Current Objective"}</span>
                  </span>
                  {activeTask && (
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20">
                      {minsLeft}m {language === "bn" ? "বাকি" : "left"}
                    </span>
                  )}
                </div>

                {activeTask ? (
                  <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
                    <p className="text-[10px] font-mono font-semibold text-indigo-400 mb-0.5">{activeTask.time}</p>
                    <h5 className="text-xs font-black text-white leading-tight line-clamp-2">{activeTask.title}</h5>
                  </div>
                ) : (
                  <div className="p-2.5 rounded-xl bg-slate-950/40 border border-slate-800/40 border-dashed text-center">
                    <p className="text-xs font-semibold text-slate-500">{translations.noActiveTask}</p>
                  </div>
                )}
              </div>

              {/* NEXT TASK PREVIEW */}
              <div className="space-y-1">
                <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 flex items-center space-x-1">
                  <ChevronRight className="h-3 w-3 text-indigo-400" />
                  <span>{language === "bn" ? "পরবর্তী কাজ (Next Task)" : "Upcoming Next"}</span>
                </span>

                {nextTask ? (
                  <div className="p-2 rounded-xl bg-slate-950/20 border border-slate-800/40 flex items-center justify-between">
                    <div className="truncate pr-2">
                      <p className="text-[11px] font-bold text-slate-300 truncate leading-snug">{nextTask.title}</p>
                      <p className="text-[9px] font-mono text-slate-500">{nextTask.time}</p>
                    </div>
                    <span className="text-[9px] font-mono text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-1.5 py-0.5 rounded font-bold shrink-0">
                      +{minTimeDiff}m
                    </span>
                  </div>
                ) : (
                  <p className="text-[10px] text-slate-500 italic px-2">{language === "bn" ? "আর কোনো কাজ তালিকাভুক্ত নেই" : "No more events today"}</p>
                )}
              </div>

              {/* FOOTER METADATA / PRAYER ALERTS */}
              <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between">
                <span className="text-[9px] font-bold tracking-widest text-slate-500 uppercase flex items-center space-x-1 font-mono">
                  <Clock className="h-2.5 w-2.5" />
                  <span>{currentTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
                </span>
                {"documentPictureInPicture" in window ? (
                  <button
                    onClick={handleLaunchPip}
                    className="text-[9px] font-bold text-indigo-400 hover:text-indigo-300 bg-indigo-950/40 hover:bg-indigo-950/70 px-2 py-0.5 rounded border border-indigo-900/30 flex items-center space-x-1 cursor-pointer transition-colors"
                  >
                    <Maximize2 className="h-2.5 w-2.5" />
                    <span>{pipActive ? (language === "bn" ? "ভাসমান বন্ধ করুন" : "Close PiP") : (language === "bn" ? "স্ক্রিনের ওপরে রাখুন (PiP)" : "Float on Screen (PiP)")}</span>
                  </button>
                ) : (
                  <span className="text-[9px] font-bold text-indigo-400 bg-indigo-950/40 px-1.5 py-0.5 rounded border border-indigo-900/30 flex items-center space-x-1">
                    <Pin className="h-2.5 w-2.5" />
                    <span>Draggable Widget</span>
                  </span>
                )}
              </div>
            </div>

            {/* Resize Corner Handle (Bottom Right) */}
            <div 
              onMouseDown={handleResizeStart}
              className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize flex items-end justify-end p-0.5 resize-handle"
              title="Drag to resize widget"
            >
              <svg width="8" height="8" viewBox="0 0 8 8" className="text-slate-600 fill-current">
                <path d="M6 0 L8 0 L8 8 L0 8 L0 6 L4 6 L4 4 L6 4 Z" />
              </svg>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
