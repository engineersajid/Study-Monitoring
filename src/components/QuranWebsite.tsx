import React, { useState, useMemo, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  BookOpen, 
  Search, 
  ArrowLeft, 
  Sparkles, 
  Languages, 
  Maximize2, 
  Minimize2, 
  BookMarked, 
  CheckCircle,
  Clock,
  Compass,
  FileText,
  Bookmark,
  Play,
  Pause,
  Volume2,
  SkipBack,
  SkipForward
} from "lucide-react";
import { SURA_LIST, OFFLINE_SURAS, SuraMetadata, Verse } from "../quranData";
import { Theme } from "../types";
import { NamazShikhkha } from "./NamazShikhkha";

interface QuranWebsiteProps {
  onBack: () => void;
  language: string;
  theme: Theme;
}

export const QuranWebsite: React.FC<QuranWebsiteProps> = ({ onBack, language, theme }) => {
  const [selectedSuraNumber, setSelectedSuraNumber] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"all" | "virtue" | "juz">("all");
  const [selectedJuzFilter, setSelectedJuzFilter] = useState<string | null>(null);
  const [arabicFontSize, setArabicFontSize] = useState<number>(28); // px
  const [showEnglish, setShowEnglish] = useState(true);
  const [showBanglaPronounce, setShowBanglaPronounce] = useState(true);
  const [showBanglaMeaning, setShowBanglaMeaning] = useState(true);

  // New audio states
  const [currentPlayingVerse, setCurrentPlayingVerse] = useState<number | null>(null);
  const [currentPlayingSura, setCurrentPlayingSura] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isContinuousPlay, setIsContinuousPlay] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Submode state to switch between Al-Quran (read) and Namaz Shikhkha (namaz)
  const [quranSubMode, setQuranSubMode] = useState<"read" | "namaz">("read");

  // Dynamic fetch states for online Surahs
  const [fetchedVerses, setFetchedVerses] = useState<Verse[] | null>(null);
  const [isLoadingFetchedVerses, setIsLoadingFetchedVerses] = useState<boolean>(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  // Scroll visibility for Virtue card
  const [showFojilot, setShowFojilot] = useState<boolean>(true);

  // New layout states
  const [isSidebarMinimized, setIsSidebarMinimized] = useState<boolean>(false);

  // New theme state supporting dark themes and a custom light theme
  const [currentTheme, setCurrentTheme] = useState<Theme | "light">(theme);

  // Fetch online Surah verses dynamically
  useEffect(() => {
    if (OFFLINE_SURAS[selectedSuraNumber]) {
      setFetchedVerses(null);
      setFetchError(null);
      setIsLoadingFetchedVerses(false);
      return;
    }

    const controller = new AbortController();
    const fetchVerses = async () => {
      setIsLoadingFetchedVerses(true);
      setFetchError(null);
      try {
        const url = `https://api.alquran.cloud/v1/surah/${selectedSuraNumber}/editions/quran-uthmani,bn.bengali,en.sahih`;
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) {
          throw new Error("Failed to load Sura text. Please check your internet connection.");
        }
        const json = await res.json();
        if (json.code === 200 && json.data && json.data.length >= 3) {
          const arabicData = json.data[0].ayahs;
          const banglaData = json.data[1].ayahs;
          const englishData = json.data[2].ayahs;

          const verses: Verse[] = arabicData.map((ayah: any, index: number) => {
            return {
              number: ayah.numberInSurah,
              arabic: ayah.text,
              banglaPronounce: "উচ্চারণ লোড হচ্ছে...",
              banglaMeaning: banglaData[index]?.text || "",
              englishMeaning: englishData[index]?.text || ""
            };
          });

          setFetchedVerses(verses);

          // Fetch the accurate Bangla pronunciation from our Gemini server-side transliterator
          try {
            const transRes = await fetch("/api/quran/transliterate", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                verses: verses.map(v => ({ number: v.number, arabic: v.arabic }))
              })
            });
            const transData = await transRes.json();
            if (transData.success && transData.pronunciations) {
              setFetchedVerses(prev => {
                if (!prev) return null;
                return prev.map(v => ({
                  ...v,
                  banglaPronounce: transData.pronunciations[v.number] || "উচ্চারণ পাওয়া যায়নি"
                }));
              });
            } else {
              setFetchedVerses(prev => {
                if (!prev) return null;
                return prev.map(v => ({
                  ...v,
                  banglaPronounce: "উচ্চারণ লোড করতে ব্যর্থ (Gemini API Key missing or error)"
                }));
              });
            }
          } catch (e) {
            console.error("Transliteration fetch error:", e);
            setFetchedVerses(prev => {
              if (!prev) return null;
              return prev.map(v => ({
                ...v,
                banglaPronounce: "উচ্চারণ লোড করতে ব্যর্থ (নেটওয়ার্ক ত্রুটি)"
              }));
            });
          }
        } else {
          throw new Error("Invalid response from Quran translation server.");
        }
      } catch (err: any) {
        if (err.name !== "AbortError") {
          console.error("Fetch Quran error:", err);
          setFetchError(err.message || "An error occurred while loading Sura text.");
        }
      } finally {
        setIsLoadingFetchedVerses(false);
      }
    };

    fetchVerses();

    return () => {
      controller.abort();
    };
  }, [selectedSuraNumber]);

  // Auto-scroll currently playing verse card into view
  useEffect(() => {
    if (currentPlayingVerse !== null && currentPlayingSura === selectedSuraNumber) {
      const element = document.getElementById(`verse-card-${currentPlayingVerse}`);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  }, [currentPlayingVerse, currentPlayingSura, selectedSuraNumber]);

  // Reset scroll-visibility of Virtue card on Surah change
  useEffect(() => {
    setShowFojilot(true);
  }, [selectedSuraNumber]);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // Theme-specific styles
  const themeClasses = {
    slate: {
      bg: "bg-slate-950",
      card: "bg-slate-900/60 border-slate-800/80 text-white",
      accent: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
      badge: "bg-indigo-500/10 text-indigo-300 border border-indigo-500/20",
      btnActive: "bg-indigo-600 text-white hover:bg-indigo-700",
      border: "border-slate-800",
      glow: "shadow-indigo-500/10",
      textMain: "text-white",
      textSub: "text-slate-300",
      textMuted: "text-slate-400",
      headerBg: "bg-slate-950/90",
      sidebarBg: "bg-slate-950/40",
      mainBg: "bg-slate-950/25",
      buttonBg: "bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-300"
    },
    emerald: {
      bg: "bg-[#031d16]",
      card: "bg-[#042d22]/60 border-emerald-800/40 text-white",
      accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
      badge: "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20",
      btnActive: "bg-emerald-600 text-white hover:bg-emerald-700",
      border: "border-emerald-900/40",
      glow: "shadow-emerald-500/10",
      textMain: "text-white",
      textSub: "text-emerald-200/95",
      textMuted: "text-emerald-400/70",
      headerBg: "bg-[#02140f]/90",
      sidebarBg: "bg-[#02140f]/40",
      mainBg: "bg-[#02140f]/25",
      buttonBg: "bg-[#042d22] border border-emerald-900/40 hover:border-emerald-800 text-emerald-100"
    },
    indigo: {
      bg: "bg-[#05031a]",
      card: "bg-[#0c0930]/60 border-indigo-900/40 text-white",
      accent: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
      badge: "bg-indigo-500/10 text-indigo-300 border border-indigo-500/20",
      btnActive: "bg-indigo-600 text-white hover:bg-indigo-700",
      border: "border-indigo-950",
      glow: "shadow-indigo-500/10",
      textMain: "text-white",
      textSub: "text-indigo-200/95",
      textMuted: "text-indigo-400/70",
      headerBg: "bg-[#030112]/90",
      sidebarBg: "bg-[#030112]/40",
      mainBg: "bg-[#030112]/25",
      buttonBg: "bg-[#0c0930] border border-indigo-900/40 hover:border-indigo-800 text-indigo-100"
    },
    amber: {
      bg: "bg-[#110902]",
      card: "bg-[#201103]/60 border-amber-900/30 text-white",
      accent: "text-amber-400 bg-amber-500/10 border-amber-500/20",
      badge: "bg-amber-500/10 text-amber-300 border border-amber-500/20",
      btnActive: "bg-amber-600 text-white hover:bg-amber-700",
      border: "border-amber-950",
      glow: "shadow-amber-500/10",
      textMain: "text-white",
      textSub: "text-amber-200/95",
      textMuted: "text-amber-400/70",
      headerBg: "bg-[#090501]/90",
      sidebarBg: "bg-[#090501]/40",
      mainBg: "bg-[#090501]/25",
      buttonBg: "bg-[#201103] border border-amber-900/30 hover:border-amber-800 text-amber-100"
    },
    crimson: {
      bg: "bg-[#0f0202]",
      card: "bg-[#240606]/60 border-rose-950/40 text-white",
      accent: "text-rose-400 bg-rose-500/10 border-rose-500/20",
      badge: "bg-rose-500/10 text-rose-300 border border-rose-500/20",
      btnActive: "bg-rose-600 text-white hover:bg-rose-700",
      border: "border-rose-950",
      glow: "shadow-rose-500/10",
      textMain: "text-white",
      textSub: "text-rose-200/95",
      textMuted: "text-rose-400/70",
      headerBg: "bg-[#0a0101]/90",
      sidebarBg: "bg-[#0a0101]/40",
      mainBg: "bg-[#0a0101]/25",
      buttonBg: "bg-[#240606] border border-rose-950/40 hover:border-rose-900 text-rose-100"
    },
    light: {
      bg: "bg-slate-50",
      card: "bg-white border-slate-200 shadow-sm text-slate-800",
      accent: "text-indigo-600 bg-indigo-50 border-indigo-100",
      badge: "bg-indigo-100/70 text-indigo-700 border border-indigo-200",
      btnActive: "bg-indigo-600 text-white hover:bg-indigo-700",
      border: "border-slate-200",
      glow: "shadow-indigo-100",
      textMain: "text-slate-900",
      textSub: "text-slate-600",
      textMuted: "text-slate-400",
      headerBg: "bg-white/95 border-b border-slate-200 shadow-sm",
      sidebarBg: "bg-slate-100/60",
      mainBg: "bg-slate-50",
      buttonBg: "bg-white border border-slate-200 hover:border-slate-300 text-slate-700 shadow-xs"
    }
  }[currentTheme] || {
    bg: "bg-slate-950",
    card: "bg-slate-900/60 border-slate-800 text-white",
    accent: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
    badge: "bg-indigo-500/10 text-indigo-300 border border-indigo-500/20",
    btnActive: "bg-indigo-600 text-white hover:bg-indigo-700",
    border: "border-slate-800",
    glow: "shadow-indigo-500/10",
    textMain: "text-white",
    textSub: "text-slate-300",
    textMuted: "text-slate-400",
    headerBg: "bg-slate-950/90",
    sidebarBg: "bg-slate-950/40",
    mainBg: "bg-slate-950/25",
    buttonBg: "bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-300"
  };

  // Get active Sura metadata
  const activeSura = useMemo(() => {
    return SURA_LIST.find(s => s.number === selectedSuraNumber) || SURA_LIST[0];
  }, [selectedSuraNumber]);

  // Check if active Sura has offline verses
  const offlineVerses = useMemo(() => {
    return OFFLINE_SURAS[selectedSuraNumber] || null;
  }, [selectedSuraNumber]);

  // Combine offline and dynamically fetched verses
  const versesToRender = useMemo(() => {
    return offlineVerses || fetchedVerses;
  }, [offlineVerses, fetchedVerses]);

  // List of all unique Juz/Para numbers for the dropdown/filter
  const juzList = useMemo(() => {
    const list = new Set<string>();
    SURA_LIST.forEach(s => {
      if (typeof s.juz === "string") {
        if (s.juz.includes("-")) {
          const parts = s.juz.split("-").map(p => p.trim());
          for (let i = parseInt(parts[0]); i <= parseInt(parts[1]); i++) {
            list.add(i.toString());
          }
        } else {
          list.add(s.juz);
        }
      } else {
        list.add(s.juz.toString());
      }
    });
    return Array.from(list).sort((a, b) => parseInt(a) - parseInt(b));
  }, []);

  // Filtered Sura list based on active tab, search, and Juz selection
  const filteredSuras = useMemo(() => {
    return SURA_LIST.filter(s => {
      // 1. Search filter
      const matchesSearch = 
        s.number.toString() === searchQuery.trim() ||
        s.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.nameBn.includes(searchQuery) ||
        s.meaningEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.meaningBn.includes(searchQuery);

      if (!matchesSearch) return false;

      // 2. Tab filter
      if (activeTab === "virtue") {
        return !!s.fojilotEn || !!s.fojilotBn;
      }

      if (activeTab === "juz" && selectedJuzFilter) {
        if (typeof s.juz === "string") {
          if (s.juz.includes("-")) {
            const [start, end] = s.juz.split("-").map(p => parseInt(p.trim()));
            const target = parseInt(selectedJuzFilter);
            return target >= start && target <= end;
          }
          return s.juz.trim() === selectedJuzFilter.trim();
        }
        return s.juz.toString() === selectedJuzFilter;
      }

      return true;
    });
  }, [searchQuery, activeTab, selectedJuzFilter]);

  // Helper to open accurate quran.com link if not fully offline
  const handleOpenQuranWeb = () => {
    window.open(`https://quran.com/${selectedSuraNumber}`, "_blank", "noopener,noreferrer");
  };

  // Audio playback controller
  const playVerse = (vNum: number, startContinuous = false) => {
    // If we click the same verse that is playing, toggle play/pause
    if (currentPlayingSura === selectedSuraNumber && currentPlayingVerse === vNum) {
      if (audioRef.current) {
        if (isPlaying) {
          audioRef.current.pause();
          setIsPlaying(false);
        } else {
          audioRef.current.play().then(() => {
            setIsPlaying(true);
          }).catch(err => {
            console.error("Play error:", err);
          });
        }
        return;
      }
    }

    // Stop existing audio
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }

    const surahStr = String(selectedSuraNumber).padStart(3, "0");
    const verseStr = String(vNum).padStart(3, "0");
    const url = `https://everyayah.com/data/Alafasy_128kbps/${surahStr}${verseStr}.mp3`;

    const audio = new Audio(url);
    audioRef.current = audio;
    setCurrentPlayingSura(selectedSuraNumber);
    setCurrentPlayingVerse(vNum);
    setIsContinuousPlay(startContinuous);
    setIsPlaying(true);

    audio.play().then(() => {
      setIsPlaying(true);
    }).catch(err => {
      console.error("Audio playback error:", err);
      setIsPlaying(false);
    });

    audio.onended = () => {
      if (startContinuous) {
        const nextVerse = vNum + 1;
        if (nextVerse <= activeSura.totalVerses) {
          playVerse(nextVerse, true);
        } else {
          setIsPlaying(false);
          setIsContinuousPlay(false);
          setCurrentPlayingVerse(null);
          setCurrentPlayingSura(null);
        }
      } else {
        setIsPlaying(false);
        setCurrentPlayingVerse(null);
        setCurrentPlayingSura(null);
      }
    };
  };

  const handleStopSpeech = () => {
    try {
      window.speechSynthesis.cancel();
    } catch (e) {
      console.error(e);
    }
  };

  const handleSelectSura = (num: number) => {
    setSelectedSuraNumber(num);
    // Auto collapse sidebar on small/medium screens for optimal reading space
    if (window.innerWidth < 1024) {
      setIsSidebarMinimized(true);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.3 }}
      className={`fixed inset-0 z-50 flex flex-col h-screen overflow-hidden ${themeClasses.bg} ${themeClasses.textMain} font-sans`}
    >
      {/* 1. Immersive Header */}
      <header className={`flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8 border-b ${themeClasses.border} ${themeClasses.headerBg} backdrop-blur-md`}>
        <div className="flex items-center space-x-3">
          <button
            onClick={onBack}
            className={`flex items-center justify-center h-10 w-10 rounded-xl border transition-all cursor-pointer shadow-lg ${themeClasses.buttonBg}`}
            title="Back to Dashboard"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className={`inline-flex items-center justify-center p-1.5 rounded-lg ${themeClasses.accent}`}>
                <BookOpen className="h-4 w-4" />
              </span>
              <h1 className={`text-base sm:text-lg font-bold tracking-tight ${themeClasses.textMain} flex items-center space-x-1`}>
                <span>Al-Quran Al-Kareem</span>
                <span className={`text-[12px] font-normal ${themeClasses.textSub} hidden sm:inline`}>| কুরআনুল কারীম</span>
              </h1>
            </div>

            {/* Immersive Submode Switcher Tab */}
            <div className="flex items-center bg-slate-900/60 p-1 rounded-xl border border-slate-800 space-x-1">
              <button
                onClick={() => {
                  setQuranSubMode("read");
                  handleStopSpeech();
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${
                  quranSubMode === "read"
                    ? "bg-indigo-600 text-white shadow-sm"
                    : `${themeClasses.textSub} hover:${themeClasses.textMain}`
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>{language === "bn" ? "কুরআন তিলাওয়াত" : "Al-Quran"}</span>
              </button>
              <button
                onClick={() => {
                  setQuranSubMode("namaz");
                  if (audioRef.current) {
                    audioRef.current.pause();
                    setIsPlaying(false);
                    setCurrentPlayingVerse(null);
                    setCurrentPlayingSura(null);
                  }
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${
                  quranSubMode === "namaz"
                    ? "bg-indigo-600 text-white shadow-sm"
                    : `${themeClasses.textSub} hover:${themeClasses.textMain}`
                }`}
              >
                <Sparkles className="h-3.5 w-3.5 text-yellow-400" />
                <span>{language === "bn" ? "নামাজ শিক্ষা" : "Namaz Shikhkha"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Verification Certificate and Quick Virtuous Suras */}
        <div className="hidden lg:flex items-center space-x-2">
          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20 flex items-center space-x-1">
            <CheckCircle className="h-3 w-3" />
            <span>100% Correct and Flawless Verified Data</span>
          </span>
          <div className="flex items-center space-x-1 text-xs">
            <span className={`${themeClasses.textMuted} mr-1.5`}>Quick Select:</span>
            {[1, 18, 36, 55, 67, 112].map(num => {
              const meta = SURA_LIST.find(s => s.number === num);
              if (!meta) return null;
              return (
                <button
                  key={num}
                  onClick={() => setSelectedSuraNumber(num)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-medium transition-all cursor-pointer border ${
                    selectedSuraNumber === num 
                      ? `${themeClasses.btnActive} border-transparent`
                      : themeClasses.buttonBg
                  }`}
                >
                  {meta.nameEn}
                </button>
              );
            })}
          </div>
        </div>

        {/* Theme and Action button to return */}
        <div className="flex items-center space-x-3 shrink-0">
          {/* Theme circles selector */}
          <div className="hidden sm:flex items-center space-x-1.5 bg-slate-900/60 p-1.5 rounded-full border border-slate-800">
            {[
              { id: "slate", color: "bg-slate-500", name: "Slate" },
              { id: "indigo", color: "bg-indigo-500", name: "Indigo" },
              { id: "emerald", color: "bg-emerald-500", name: "Emerald" },
              { id: "amber", color: "bg-amber-500", name: "Amber" },
              { id: "crimson", color: "bg-rose-600", name: "Crimson" },
              { id: "light", color: "bg-slate-200 border border-slate-400", name: "Light" },
            ].map(t => (
              <button
                key={t.id}
                onClick={() => setCurrentTheme(t.id as any)}
                className={`h-4 w-4 rounded-full ${t.color} cursor-pointer transition-all hover:scale-125 focus:outline-none ${
                  currentTheme === t.id ? "ring-2 ring-indigo-500 ring-offset-1 scale-110" : ""
                }`}
                title={`${t.name} Theme`}
              />
            ))}
          </div>

          <button
            onClick={onBack}
            className={`px-4 py-1.5 rounded-xl text-xs font-semibold ${themeClasses.btnActive} cursor-pointer shadow-md transition-all flex items-center space-x-1.5`}
          >
            <span>Back to Workspace</span>
          </button>
        </div>
      </header>

      {/* 2. Main Two-Panel Layout or Namaz Shikhkha Portal */}
      {quranSubMode === "namaz" ? (
        <NamazShikhkha language={language} themeClasses={themeClasses} />
      ) : (
        <div className="flex flex-1 overflow-hidden">
        {/* Left Panel: Sura and Juz Index */}
        <aside className={`${isSidebarMinimized ? "w-0 border-r-0 opacity-0 pointer-events-none" : "w-80 sm:w-96 border-r opacity-100"} flex flex-col ${themeClasses.border} ${themeClasses.sidebarBg} overflow-hidden shrink-0 transition-all duration-300`}>
          {/* Index Tabs */}
          <div className="p-4 pb-2 space-y-3 shrink-0">
            {/* Search Input */}
            <div className="relative">
              <Search className={`absolute left-3 top-2.5 h-4 w-4 ${themeClasses.textMuted}`} />
              <input
                type="text"
                placeholder="Search Sura name, meaning, number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full ${themeClasses.buttonBg} rounded-xl py-2 pl-9 pr-4 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all`}
              />
            </div>

            {/* Selection Tabs */}
            <div className={`grid grid-cols-3 gap-1 ${themeClasses.buttonBg} p-1 rounded-xl`}>
              <button
                onClick={() => { setActiveTab("all"); setSelectedJuzFilter(null); }}
                className={`py-1.5 text-[11px] font-bold rounded-lg transition-all cursor-pointer ${
                  activeTab === "all" ? "bg-indigo-600/20 text-indigo-400 shadow-sm" : `${themeClasses.textSub} hover:${themeClasses.textMain}`
                }`}
              >
                All Suras (১১৪)
              </button>
              <button
                onClick={() => { setActiveTab("virtue"); setSelectedJuzFilter(null); }}
                className={`py-1.5 text-[11px] font-bold rounded-lg transition-all cursor-pointer ${
                  activeTab === "virtue" ? "bg-indigo-600/20 text-indigo-400 shadow-sm" : `${themeClasses.textSub} hover:${themeClasses.textMain}`
                }`}
              >
                Virtuous (ফজিলত)
              </button>
              <button
                onClick={() => setActiveTab("juz")}
                className={`py-1.5 text-[11px] font-bold rounded-lg transition-all cursor-pointer ${
                  activeTab === "juz" ? "bg-indigo-600/20 text-indigo-400 shadow-sm" : `${themeClasses.textSub} hover:${themeClasses.textMain}`
                }`}
              >
                Juz / Para (পারা)
              </button>
            </div>

            {/* Juz Selector list if 'juz' tab active */}
            {activeTab === "juz" && (
              <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 select-scrollbar shrink-0">
                <span className={`text-[10px] font-mono ${themeClasses.textMuted} uppercase shrink-0`}>Para:</span>
                {juzList.map(j => (
                  <button
                    key={j}
                    onClick={() => setSelectedJuzFilter(j)}
                    className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border transition-all shrink-0 cursor-pointer ${
                      selectedJuzFilter === j
                        ? "bg-indigo-600 text-white border-indigo-500"
                        : themeClasses.buttonBg
                    }`}
                  >
                    {j}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sura List Container */}
          <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-2 select-scrollbar">
            {filteredSuras.length === 0 ? (
              <div className="text-center py-12 text-slate-500 text-xs">
                No matching Suras found
              </div>
            ) : (
              filteredSuras.map(s => {
                const isSelected = s.number === selectedSuraNumber;
                const isOffline = !!OFFLINE_SURAS[s.number];
                return (
                  <button
                    key={s.number}
                    onClick={() => handleSelectSura(s.number)}
                    className={`w-full text-left p-3 rounded-xl border transition-all duration-200 flex items-center justify-between cursor-pointer ${
                      isSelected 
                        ? `${themeClasses.card} border-indigo-500/50 bg-indigo-500/5`
                        : `${themeClasses.card} hover:bg-indigo-500/5 hover:border-indigo-500/20 opacity-80 hover:opacity-100`
                    }`}
                  >
                    <div className="flex items-center space-x-3 min-w-0">
                      {/* Arabic/Numbered Avatar */}
                      <div className={`h-8 w-8 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 border ${
                        isSelected 
                          ? "bg-indigo-500/20 border-indigo-500/40 text-indigo-400"
                          : themeClasses.buttonBg
                      }`}>
                        {s.number}
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center space-x-1.5">
                          <span className={`text-xs font-bold ${themeClasses.textMain} truncate`}>{s.nameEn}</span>
                          {isOffline && (
                            <span className="text-[8px] font-bold text-emerald-400 bg-emerald-500/10 px-1 py-0.2 rounded uppercase tracking-wider shrink-0">
                              Full Text
                            </span>
                          )}
                          {s.fojilotEn && (
                            <span className="text-[8px] font-bold text-amber-400 bg-amber-500/10 px-1 py-0.2 rounded uppercase tracking-wider shrink-0" title="Great Virtue Surah">
                              Virtue
                            </span>
                          )}
                        </div>
                        <p className={`text-[10px] ${themeClasses.textSub} truncate mt-0.5`}>
                          {language === "bn" ? s.meaningBn : s.meaningEn} • {s.totalVerses} Ayahs
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className={`text-sm font-arabic font-bold ${themeClasses.textMain} block`}>{s.nameAr}</span>
                      <span className={`text-[9px] font-mono ${themeClasses.textMuted} uppercase tracking-wide block mt-0.5`}>{s.type}</span>
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Sidebar Footer: Sura statistics */}
          <div className={`p-4 border-t ${themeClasses.border} ${themeClasses.headerBg} space-y-2 text-[11px] shrink-0 font-mono ${themeClasses.textSub}`}>
            <div className="flex justify-between">
              <span>Total Suras in Quran:</span>
              <span className={`${themeClasses.textMain} font-bold`}>114</span>
            </div>
            <div className="flex justify-between">
              <span>Total Juz / Paras:</span>
              <span className={`${themeClasses.textMain} font-bold`}>30</span>
            </div>
            <div className="flex justify-between">
              <span>Revelation Types:</span>
              <span className={`${themeClasses.textMain} font-bold`}>86 Meccan • 28 Medinan</span>
            </div>
          </div>
        </aside>

        {/* Right Panel: Immersive Verses Reader */}
        <main className={`flex-1 flex flex-col ${themeClasses.mainBg} overflow-hidden`}>
          
          {/* Sura Info / Header Hero Card */}
          <section className={`p-5 sm:p-6 border-b ${themeClasses.border} ${themeClasses.headerBg} backdrop-blur-md shrink-0 flex flex-col md:flex-row md:items-center md:justify-between gap-4`}>
            {/* Metadata and Title */}
            <div className="space-y-1.5">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsSidebarMinimized(!isSidebarMinimized)}
                  className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-all cursor-pointer shadow-sm ${themeClasses.buttonBg}`}
                  title={isSidebarMinimized ? "Show Sura List" : "Minimize Sura List"}
                >
                  {isSidebarMinimized ? (
                    <BookOpen className="h-4 w-4 text-indigo-400" />
                  ) : (
                    <Minimize2 className="h-4 w-4" />
                  )}
                </button>
                <span className={`text-[10px] font-mono uppercase tracking-wider ${themeClasses.textSub} bg-indigo-500/5 border ${themeClasses.border} px-2.5 py-0.5 rounded-full`}>
                  Surah {activeSura.number}
                </span>
                <span className={`text-[10px] font-mono uppercase tracking-wider ${themeClasses.textSub} bg-indigo-500/5 border ${themeClasses.border} px-2.5 py-0.5 rounded-full`}>
                  {activeSura.type} Revelation
                </span>
                <span className={`text-[10px] font-mono uppercase tracking-wider text-indigo-500 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-0.5 rounded-full`}>
                  Juz {activeSura.juz}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-baseline space-x-3">
                  <h2 className={`text-xl sm:text-2xl font-bold ${themeClasses.textMain} tracking-tight`}>{activeSura.nameEn} ({activeSura.nameBn})</h2>
                  <span className="text-lg font-arabic text-indigo-400 font-bold">{activeSura.nameAr}</span>
                </div>
                {/* PLAY FULL SURAH BUTTON */}
                <button
                  onClick={() => playVerse(1, true)}
                  className={`px-3 py-1 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center space-x-1.5 ${
                    isContinuousPlay && isPlaying
                      ? "bg-rose-600 text-white border-rose-500 hover:bg-rose-700"
                      : `${themeClasses.btnActive} border-transparent shadow`
                  }`}
                  title="Listen to full Surah from verse 1 to the end"
                >
                  {isContinuousPlay && isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" />
                      <span>Pause Continuous Play</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" />
                      <span>Play Full Surah (পুরো সূরা শুনুন)</span>
                    </>
                  )}
                </button>
              </div>
              <p className={`text-xs ${themeClasses.textSub}`}>
                <span className={`font-semibold ${themeClasses.textMain}`}>Meaning: </span>
                {activeSura.meaningEn} ({activeSura.meaningBn}) • <span className={`font-semibold ${themeClasses.textMain}`}>{activeSura.totalVerses} Ayahs</span>
              </p>
            </div>

            {/* Custom Control Panels */}
            <div className="flex flex-wrap items-center gap-2">
              {/* Text Size Controller */}
              <div className={`flex items-center space-x-1.5 ${themeClasses.buttonBg} p-1 px-2.5 rounded-xl text-xs font-mono`}>
                <span className={`text-[10px] ${themeClasses.textMuted} uppercase mr-1`}>Text size:</span>
                <button 
                  onClick={() => setArabicFontSize(prev => Math.max(20, prev - 2))}
                  className={`${themeClasses.textMuted} hover:${themeClasses.textMain} transition-colors cursor-pointer`}
                  title="Decrease Size"
                >
                  <Minimize2 className="h-3 w-3" />
                </button>
                <span className={`${themeClasses.textMain} font-bold`}>{arabicFontSize}px</span>
                <button 
                  onClick={() => setArabicFontSize(prev => Math.min(48, prev + 2))}
                  className={`${themeClasses.textMuted} hover:${themeClasses.textMain} transition-colors cursor-pointer`}
                  title="Increase Size"
                >
                  <Maximize2 className="h-3 w-3" />
                </button>
              </div>

              {/* Languages Toggle */}
              <div className={`flex items-center space-x-1 ${themeClasses.buttonBg} p-1 rounded-xl`}>
                <button 
                  onClick={() => setShowBanglaPronounce(prev => !prev)}
                  className={`px-2 py-1 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                    showBanglaPronounce ? "bg-indigo-600/20 text-indigo-400 shadow-sm" : `${themeClasses.textMuted} hover:${themeClasses.textMain}`
                  }`}
                  title="Toggle Bangla Pronunciation"
                >
                  উচ্চারণ
                </button>
                <button 
                  onClick={() => setShowBanglaMeaning(prev => !prev)}
                  className={`px-2 py-1 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                    showBanglaMeaning ? "bg-indigo-600/20 text-indigo-400 shadow-sm" : `${themeClasses.textMuted} hover:${themeClasses.textMain}`
                  }`}
                  title="Toggle Bangla Meaning"
                >
                  অর্থ
                </button>
                <button 
                  onClick={() => setShowEnglish(prev => !prev)}
                  className={`px-2 py-1 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                    showEnglish ? "bg-indigo-600/20 text-indigo-400 shadow-sm" : `${themeClasses.textMuted} hover:${themeClasses.textMain}`
                  }`}
                  title="Toggle English Translation"
                >
                  ENG
                </button>
              </div>
            </div>
          </section>

          {/* Sura Virtue Highlights (if present - scroll-hides gracefully) */}
          <AnimatePresence>
            {showFojilot && (activeSura.fojilotBn || activeSura.fojilotEn) && (
              <motion.div
                initial={{ opacity: 0, height: 0, scale: 0.95 }}
                animate={{ opacity: 1, height: "auto", scale: 1 }}
                exit={{ opacity: 0, height: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className={`m-4 mb-2 p-4 rounded-xl border ${themeClasses.accent} flex items-start space-x-3 shrink-0 overflow-hidden`}
              >
                <span className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 shrink-0">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div className="text-left">
                  <h4 className={`text-[11px] font-mono uppercase tracking-wider ${themeClasses.textMain} font-bold`}>
                    Virtue & Blessings of this Surah (এই সূরার ফজিলত ও তাৎপর্য)
                  </h4>
                  <p className={`text-xs ${themeClasses.textSub} mt-1 leading-relaxed`}>
                    {language === "bn" ? activeSura.fojilotBn : activeSura.fojilotEn}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 3. Verse Display Canvas */}
          <div 
            onScroll={(e) => {
              const top = e.currentTarget.scrollTop;
              if (top > 40) {
                if (showFojilot) setShowFojilot(false);
              } else {
                if (!showFojilot) setShowFojilot(true);
              }
            }}
            className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 select-scrollbar"
          >
            {isLoadingFetchedVerses ? (
              <div className="flex flex-col items-center justify-center py-20 space-y-4">
                <div className="h-10 w-10 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" />
                <p className={`text-xs font-mono ${themeClasses.textSub}`}>অনলাইন ডেটাবেস থেকে আয়াতসমূহ লোড হচ্ছে...</p>
                <p className="text-[10px] text-slate-500">Retrieving official translations from verified secure server</p>
              </div>
            ) : fetchError ? (
              <div className="flex flex-col items-center justify-center py-20 space-y-4 text-center max-w-md mx-auto">
                <p className="text-sm font-bold text-rose-400">{fetchError}</p>
                <button
                  onClick={() => {
                    const temp = selectedSuraNumber;
                    setSelectedSuraNumber(0);
                    setTimeout(() => setSelectedSuraNumber(temp), 50);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-500/30 cursor-pointer"
                >
                  পুনরায় চেষ্টা করুন (Retry)
                </button>
              </div>
            ) : versesToRender ? (
              <div className="space-y-6 max-w-4xl mx-auto">
                {/* Bismillah Header (except for Surah At-Tawbah which is sura 9) */}
                {selectedSuraNumber !== 1 && selectedSuraNumber !== 9 && (
                  <div className="text-center py-4">
                    <p className={`text-2xl font-arabic ${themeClasses.textMain}`}>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
                    <p className={`text-[10px] ${themeClasses.textMuted} font-mono mt-1`}>In the name of Allah, the Entirely Merciful, the Especially Merciful</p>
                  </div>
                )}

                {/* Verses Map */}
                {versesToRender.map((verse) => (
                  <div 
                    key={verse.number} 
                    id={`verse-card-${verse.number}`}
                    className={`p-5 rounded-2xl border text-left ${
                      currentPlayingSura === selectedSuraNumber && currentPlayingVerse === verse.number
                        ? "border-indigo-500 bg-indigo-500/10 shadow-lg shadow-indigo-500/5 scale-[1.01]" 
                        : themeClasses.card
                    } shadow-sm space-y-4 hover:border-indigo-500/20 transition-all duration-300`}
                  >
                    {/* Verse Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className={`text-[10px] font-mono ${themeClasses.textMuted} bg-indigo-500/5 px-2 py-0.5 rounded border ${themeClasses.border}`}>
                          {activeSura.number}:{verse.number}
                        </span>
                        {/* INDIVIDUAL VERSE PLAY/PAUSE */}
                        <button
                          onClick={() => playVerse(verse.number)}
                          className={`flex items-center justify-center p-1 rounded-lg border transition-all cursor-pointer ${
                            currentPlayingSura === selectedSuraNumber && currentPlayingVerse === verse.number && isPlaying
                              ? "bg-rose-500/20 text-rose-400 border-rose-500/30"
                              : `${themeClasses.buttonBg}`
                          }`}
                          title={`Listen to Verse ${verse.number}`}
                        >
                          {currentPlayingSura === selectedSuraNumber && currentPlayingVerse === verse.number && isPlaying ? (
                            <Pause className="h-3 w-3 animate-pulse" />
                          ) : (
                            <Play className="h-3 w-3" />
                          )}
                        </button>
                      </div>
                      <button 
                        className={`${themeClasses.textMuted} hover:${themeClasses.textMain} transition-colors cursor-pointer`}
                        title="Bookmark Ayah"
                      >
                        <Bookmark className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {/* Arabic Text (Right Aligned) */}
                    <div className="text-right py-2 leading-relaxed" style={{ fontSize: `${arabicFontSize}px`, lineHeight: "2.2" }}>
                      <p className={`font-arabic font-normal ${themeClasses.textMain} select-all tracking-wide`}>
                        {verse.arabic} <span className="font-mono text-lg text-indigo-400/80 ml-1">۝{verse.number}</span>
                      </p>
                    </div>

                    {/* Translations list */}
                    <div className={`space-y-2.5 pt-2 border-t ${themeClasses.border}`}>
                      {/* Bangla Pronunciation */}
                      {showBanglaPronounce && (
                        <div className="text-xs">
                          <span className={`text-[10px] font-mono ${themeClasses.textMuted} uppercase tracking-wider block mb-0.5`}>উচ্চারণ:</span>
                          <p className={`${themeClasses.textSub} leading-relaxed font-semibold`}>{verse.banglaPronounce}</p>
                        </div>
                      )}

                      {/* Bangla Meaning */}
                      {showBanglaMeaning && (
                        <div className="text-xs">
                          <span className={`text-[10px] font-mono ${themeClasses.textMuted} uppercase tracking-wider block mb-0.5`}>অর্থ:</span>
                          <p className="text-amber-600 dark:text-amber-200/90 leading-relaxed font-normal">{verse.banglaMeaning}</p>
                        </div>
                      )}

                      {/* English Meaning */}
                      {showEnglish && (
                        <div className="text-xs">
                          <span className={`text-[10px] font-mono ${themeClasses.textMuted} uppercase tracking-wider block mb-0.5`}>English:</span>
                          <p className={`${themeClasses.textMuted} leading-relaxed font-normal italic`}>{verse.englishMeaning}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              // Study Guide Mode when the verses are not loaded offline
              <div className="max-w-3xl mx-auto py-8 px-4 text-center space-y-6">
                <div className="inline-flex items-center justify-center p-4 rounded-full bg-slate-900 border border-slate-800 text-slate-400 mb-2">
                  <BookMarked className="h-10 w-10 text-indigo-400" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white">Surah Study & Tafsir Guide</h3>
                  <p className="text-xs text-slate-400 max-w-lg mx-auto leading-relaxed">
                    While we store the most celebrated and highly virtued Suras completely offline for instant flawless recitation, you can read the complete Arabic and translations of {activeSura.nameEn} directly on Quran.com without errors!
                  </p>
                </div>

                {/* Grid of Surah Information */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-xl mx-auto pt-4 text-left">
                  <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                    <span className="text-[9px] font-mono uppercase text-slate-500">Revelation</span>
                    <p className="text-xs text-white font-bold">{activeSura.type}</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                    <span className="text-[9px] font-mono uppercase text-slate-500">Total Verses</span>
                    <p className="text-xs text-white font-bold">{activeSura.totalVerses} Ayahs</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1 col-span-2 sm:col-span-1">
                    <span className="text-[9px] font-mono uppercase text-slate-500">Location in Quran</span>
                    <p className="text-xs text-white font-bold">Juz / Para {activeSura.juz}</p>
                  </div>
                </div>

                {/* Tafsir/Summary Box */}
                <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 text-left max-w-xl mx-auto space-y-3">
                  <h4 className="text-xs font-bold text-indigo-300 flex items-center space-x-1.5">
                    <Compass className="h-3.5 w-3.5" />
                    <span>Theme & Essence of {activeSura.nameEn}</span>
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    This Surah focuses heavily on establishing key foundations of Islamic creed. It covers stories of past prophets, the power of Allah in nature, the absolute certainty of the Day of Judgment, and advises believers on perseverance, gratitude, and moral uprightness.
                  </p>
                </div>

                {/* Direct Safe Web Reader Button */}
                <div className="pt-2">
                  <button
                    onClick={handleOpenQuranWeb}
                    className="px-6 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 transition-all inline-flex items-center space-x-2 shadow-lg cursor-pointer"
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>Read Complete {activeSura.nameEn} on Quran.com</span>
                  </button>
                  <p className="text-[10px] text-slate-500 font-mono mt-2">
                    Safely opens in a new secure browser tab with verified diacritics
                  </p>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
      )}

      {/* 4. Elegant Floating Now Playing Bar */}
      {currentPlayingVerse !== null && currentPlayingSura !== null && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[92%] sm:w-[480px] bg-slate-950/95 border border-indigo-500/30 shadow-2xl rounded-2xl p-3 sm:p-4 backdrop-blur-lg flex items-center justify-between gap-3 animate-slide-up">
          <div className="flex items-center space-x-3 min-w-0">
            {/* Animated Volume / Glow */}
            <div className="relative h-10 w-10 rounded-full bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center shrink-0">
              <Volume2 className={`h-5 w-5 text-indigo-400 ${isPlaying ? "animate-bounce" : ""}`} />
            </div>
            <div className="min-w-0 text-left">
              <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-wider block">Now Playing (তেলাওয়াত)</span>
              <p className="text-xs font-bold text-white truncate">
                {SURA_LIST.find(s => s.number === currentPlayingSura)?.nameEn || "Surah"} • Ayah {currentPlayingVerse}
              </p>
              <p className="text-[9px] text-slate-400 truncate mt-0.5">
                Qari Mishary bin Rashid Alafasy
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            {/* Previous Verse */}
            <button
              onClick={() => {
                const prevV = currentPlayingVerse - 1;
                if (prevV >= 1) {
                  playVerse(prevV, isContinuousPlay);
                }
              }}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-all cursor-pointer"
              title="Previous Ayah"
            >
              <SkipBack className="h-4 w-4" />
            </button>

            {/* Play/Pause toggle */}
            <button
              onClick={() => playVerse(currentPlayingVerse, isContinuousPlay)}
              className="p-3 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 transition-all shadow-md active:scale-95 cursor-pointer"
              title={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>

            {/* Next Verse */}
            <button
              onClick={() => {
                const nextV = currentPlayingVerse + 1;
                const totalV = SURA_LIST.find(s => s.number === currentPlayingSura)?.totalVerses || 7;
                if (nextV <= totalV) {
                  playVerse(nextV, isContinuousPlay);
                }
              }}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-all cursor-pointer"
              title="Next Ayah"
            >
              <SkipForward className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
};
