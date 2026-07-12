import React from "react";
import { ScheduleItem, Language, ScheduleCategory } from "../types";
import {
  TrendingUp,
  Award,
  Heart,
  AlertTriangle,
  BookOpen,
  Code,
  GraduationCap,
  Activity,
  CheckSquare,
} from "lucide-react";
import { motion } from "motion/react";

interface AnalyticsMatrixProps {
  schedule: ScheduleItem[];
  translations: any;
  language: Language;
}

export const AnalyticsMatrix: React.FC<AnalyticsMatrixProps> = ({
  schedule,
  translations,
  language,
}) => {
  // Map categories to hours allocation in the 24h plan
  const getCategoryHours = (category: ScheduleCategory): number => {
    switch (category) {
      case "ielts":
        return 5.0; // 5 hours total allocated
      case "flutter":
        return 3.0; // 3 hours total allocated
      case "thesis":
        return 2.75; // 2.75 hours allocated
      case "rest":
        return 2.5; // 2.5 hours allocated
      case "nutrition":
        return 3.0; // 3 hours allocated
      case "prayer":
        return 2.5; // 2.5 hours allocated
    }
  };

  // Calculate actual hours completed dynamically based on isCompleted
  const getCompletedHours = (category: ScheduleCategory): number => {
    const totalAllocated = getCategoryHours(category);
    const categoryTasks = schedule.filter((item) => item.category === category);
    const completedTasks = categoryTasks.filter((item) => item.isCompleted);
    
    if (categoryTasks.length === 0) return 0;
    const ratio = completedTasks.length / categoryTasks.length;
    return Math.round(totalAllocated * ratio * 100) / 100;
  };

  // Categories list for displaying metrics
  const analysisCategories: {
    key: ScheduleCategory;
    icon: React.ReactNode;
    color: string;
    border: string;
    glow: string;
    fill: string;
  }[] = [
    {
      key: "ielts",
      icon: <BookOpen className="h-5 w-5" />,
      color: "text-purple-400",
      border: "border-purple-500/10",
      glow: "shadow-purple-500/5",
      fill: "bg-purple-500",
    },
    {
      key: "flutter",
      icon: <Code className="h-5 w-5" />,
      color: "text-cyan-400",
      border: "border-cyan-500/10",
      glow: "shadow-cyan-500/5",
      fill: "bg-cyan-500",
    },
    {
      key: "thesis",
      icon: <GraduationCap className="h-5 w-5" />,
      color: "text-blue-400",
      border: "border-blue-500/10",
      glow: "shadow-blue-500/5",
      fill: "bg-blue-500",
    },
    {
      key: "rest",
      icon: <Heart className="h-5 w-5" />,
      color: "text-emerald-400",
      border: "border-emerald-500/10",
      glow: "shadow-emerald-500/5",
      fill: "bg-emerald-500",
    },
    {
      key: "nutrition",
      icon: <Activity className="h-5 w-5" />,
      color: "text-amber-400",
      border: "border-amber-500/10",
      glow: "shadow-amber-500/5",
      fill: "bg-amber-500",
    },
    {
      key: "prayer",
      icon: <TrendingUp className="h-5 w-5" />,
      color: "text-indigo-400",
      border: "border-indigo-500/10",
      glow: "shadow-indigo-500/5",
      fill: "bg-indigo-500",
    },
  ];

  // Global calculations
  const totalCompletedTasks = schedule.filter((item) => item.isCompleted).length;
  const totalTasks = schedule.length;
  const spineRestsCompleted = schedule.filter((item) => item.isCompleted && item.category === "rest").length;
  const totalSpineRests = schedule.filter((item) => item.category === "rest").length;

  // Spinal Health index calculation
  const spinalHealthScore = totalSpineRests > 0 ? Math.round((spineRestsCompleted / totalSpineRests) * 100) : 100;

  return (
    <div className="space-y-6">
      {/* Overview Bento Header Card */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold tracking-wider text-slate-400 uppercase">
              {translations.completedTasks}
            </span>
            <CheckSquare className="h-5 w-5 text-emerald-400" />
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-mono font-extrabold text-white">
              {totalCompletedTasks}
            </span>
            <span className="text-sm font-semibold text-slate-500">/ {totalTasks}</span>
          </div>
          <p className="text-[10px] text-slate-400 font-medium mt-1">
            {language === "en"
              ? "Completed task nodes in active schedule"
              : language === "bn"
              ? "সক্রিয় শিডিউলের সম্পন্ন কাজের নোড"
              : "有効スケジュール内の完了済みノード数"}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold tracking-wider text-slate-400 uppercase">
              {translations.spinalRecoveryStatus}
            </span>
            <Heart className="h-5 w-5 text-red-400" />
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-mono font-extrabold text-white">
              {spinalHealthScore}%
            </span>
          </div>
          <div className="mt-2.5 h-1.5 w-full rounded-full bg-slate-950 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-red-500 via-amber-400 to-emerald-400 transition-all duration-550"
              style={{ width: `${spinalHealthScore}%` }}
            ></div>
          </div>
          <p className="text-[10px] text-slate-400 font-medium mt-2">
            {spinalHealthScore < 50
              ? language === "en"
                ? "Warning: PLID spine stress levels high!"
                : language === "bn"
                ? "সতর্কতা: মেরুদণ্ডের চাপ খুব বেশি!"
                : "警告：PLID脊椎ストレス高レベル"
              : language === "en"
              ? "Elite postural posture. Spine is upright!"
              : language === "bn"
              ? "অনুকূল পোস্টারাল অবস্থা। মেরুদণ্ড ভালো আছে।"
              : "完璧な姿勢管理。脊椎の状態は良好です！"}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold tracking-wider text-slate-400 uppercase">
              {translations.criticalAlertCount}
            </span>
            <AlertTriangle className="h-5 w-5 text-amber-400 animate-bounce" />
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-mono font-extrabold text-white">
              {spineRestsCompleted}
            </span>
            <span className="text-sm font-semibold text-slate-500">/ {totalSpineRests}</span>
          </div>
          <p className="text-[10px] text-slate-400 font-medium mt-1">
            {language === "en"
              ? "Spire stretches completed for PLID"
              : language === "bn"
              ? "PLID এর জন্য সম্পন্ন মেরুদণ্ড প্রসারিত সেশন"
              : "PLID腰痛防止のための完了済みストレッチ数"}
          </p>
        </div>
      </div>

      {/* Main progress bars list */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl space-y-6">
        <div>
          <h3 className="font-sans text-base font-bold text-white flex items-center space-x-2">
            <Award className="h-5 w-5 text-indigo-400" />
            <span>{translations.activityBreakdown}</span>
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            {language === "en"
              ? "Dynamic metrics matching timeline nodes completion state."
              : language === "bn"
              ? "টাইমলাইন নোডগুলির সম্পন্ন অবস্থার সাথে সিঙ্ক হওয়া গতিশীল মেট্রিক্স।"
              : "タイムラインノード完了状況に同期したリアルタイム分析統計。"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {analysisCategories.map((cat) => {
            const completed = getCompletedHours(cat.key);
            const total = getCategoryHours(cat.key);
            const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

            return (
              <div
                key={cat.key}
                className={`rounded-xl border ${cat.border} bg-slate-950/40 p-5 shadow-sm ${cat.glow} hover:bg-slate-950/80 transition-all`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2.5">
                    <div className={`p-1.5 rounded-lg bg-slate-900 ${cat.color} border border-slate-800`}>
                      {cat.icon}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-100">
                        {translations[`cat_${cat.key}`]}
                      </h4>
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                        {translations.hoursSpent}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-sm font-black text-white">
                      {completed}h
                    </span>
                    <span className="font-mono text-xs text-slate-500"> / {total}h</span>
                  </div>
                </div>

                {/* Progress bar and numeric percentage */}
                <div className="flex items-center space-x-3">
                  <div className="h-2 w-full rounded-full bg-slate-900 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percent}%` }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className={`h-full ${cat.fill}`}
                    />
                  </div>
                  <span className="font-mono text-xs font-extrabold text-slate-300 shrink-0 w-8 text-right">
                    {percent}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Multitasking Synthesis & Cognitive Load Analysis Card */}
      {(() => {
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

        const overlaps: { task1: ScheduleItem; task2: ScheduleItem; overlapMinutes: number }[] = [];
        for (let i = 0; i < schedule.length; i++) {
          for (let j = i + 1; j < schedule.length; j++) {
            const t1 = schedule[i];
            const t2 = schedule[j];
            const p1 = t1.time.split("-").map(p => p.trim());
            const p2 = t2.time.split("-").map(p => p.trim());

            if (p1.length === 2 && p2.length === 2) {
              let s1 = parseTimeToMinutes(p1[0]);
              let e1 = parseTimeToMinutes(p1[1]);
              if (e1 < s1) e1 += 24 * 60;

              let s2 = parseTimeToMinutes(p2[0]);
              let e2 = parseTimeToMinutes(p2[1]);
              if (e2 < s2) e2 += 24 * 60;

              const startOverlap = Math.max(s1, s2);
              const endOverlap = Math.min(e1, e2);

              if (startOverlap < endOverlap) {
                overlaps.push({
                  task1: t1,
                  task2: t2,
                  overlapMinutes: endOverlap - startOverlap
                });
              }
            }
          }
        }

        const totalOverlapMinutes = overlaps.reduce((sum, item) => sum + item.overlapMinutes, 0);

        // Determine cognitive switching load status
        let cognitiveLoadStatus = "Optimal Focus";
        let cognitiveLoadStatusBn = "অনুকূল ফোকাস";
        let cognitiveLoadStatusJa = "最適な集中状態";
        let statusColor = "text-emerald-400 bg-emerald-500/10 border-emerald-500/25";

        if (totalOverlapMinutes > 0 && totalOverlapMinutes <= 60) {
          cognitiveLoadStatus = "Moderate Multitasking";
          cognitiveLoadStatusBn = "মাঝারি মাল্টিটাস্কিং";
          cognitiveLoadStatusJa = "標準マルチタスク";
          statusColor = "text-amber-400 bg-amber-500/10 border-amber-500/25";
        } else if (totalOverlapMinutes > 60) {
          cognitiveLoadStatus = "High Context Switching Load";
          cognitiveLoadStatusBn = "উচ্চ কনটেক্সট স্যুইচিং লোড";
          cognitiveLoadStatusJa = "高度な文脈切り替え負荷";
          statusColor = "text-rose-400 bg-rose-500/10 border-rose-500/25";
        }

        return (
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl space-y-6">
            <div>
              <h3 className="font-sans text-base font-bold text-white flex items-center space-x-2">
                <TrendingUp className="h-5 w-5 text-amber-400" />
                <span>
                  {language === "bn"
                    ? "মাল্টিটাস্কিং ও ব্রেইন লোড বিশ্লেষণ"
                    : language === "ja"
                    ? "マルチタスクと認知負荷分析"
                    : "Multitasking & Cognitive Load Analysis"}
                </span>
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                {language === "bn"
                  ? "একই সময়ে একাধিক কাজ চলার বিশ্লেষণ এবং মনোযোগের গভীরতা পর্যবেক্ষণ।"
                  : language === "ja"
                  ? "重複時間と同時進行プロセスから集中密度と脳の認知負荷を分析します。"
                  : "Analyse of simultaneous tasks running and active context switching load."}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                  {language === "bn" ? "ওভারল্যাপ সেশন" : language === "ja" ? "重複セッション" : "Overlap Sessions"}
                </span>
                <span className="text-2xl font-mono font-extrabold text-white block mt-1.5">
                  {overlaps.length}
                </span>
              </div>

              <div className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                  {language === "bn" ? "মোট ওভারল্যাপ সময়" : language === "ja" ? "合計重複時間" : "Total Overlap Duration"}
                </span>
                <span className="text-2xl font-mono font-extrabold text-white block mt-1.5">
                  {totalOverlapMinutes} <span className="text-xs text-slate-500 font-sans">mins</span>
                </span>
              </div>

              <div className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-4 flex flex-col justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                  {language === "bn" ? "কগনিটিভ লোড অবস্থা" : language === "ja" ? "脳の認知負荷状態" : "Cognitive Load State"}
                </span>
                <span className={`inline-block rounded-lg border px-2.5 py-1 text-center font-bold text-xs mt-2 truncate ${statusColor}`}>
                  {language === "bn" ? cognitiveLoadStatusBn : language === "ja" ? cognitiveLoadStatusJa : cognitiveLoadStatus}
                </span>
              </div>
            </div>

            {overlaps.length > 0 ? (
              <div className="space-y-3">
                <p className="text-xs font-bold text-slate-300">
                  {language === "bn" ? "ওভারল্যাপ করা কাজের বিবরণী:" : language === "ja" ? "重複タスクサマリー:" : "Simultaneous Task Summary:"}
                </p>
                <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-2">
                  {overlaps.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-800/50 bg-slate-950/20 p-3.5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center space-x-1.5 flex-wrap gap-y-1">
                          <span className="text-xs font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                            {item.task1.title}
                          </span>
                          <span className="text-[10px] font-black text-slate-500">➕</span>
                          <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                            {item.task2.title}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-500 font-mono">
                          {item.task1.time} & {item.task2.time}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-mono text-xs font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/20">
                          {language === "bn" ? `${item.overlapMinutes} মিনিট ওভারল্যাপ` : language === "ja" ? `${item.overlapMinutes}分 重複` : `${item.overlapMinutes} min Overlap`}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-800 p-6 text-center">
                <p className="text-xs text-slate-500">
                  {language === "bn"
                    ? "কোন সক্রিয় ওভারল্যাপ বা মাল্টিটাস্কিং নেই। সর্বোচ্চ ফোকাস বজায় রয়েছে।"
                    : language === "ja"
                    ? "重複するタスクはありません。高い集中維持状態が保たれています。"
                    : "No overlapping tasks scheduled. Perfect single-tasking efficiency is maintained."}
                </p>
              </div>
            )}
          </div>
        );
      })()}
    </div>
  );
};
