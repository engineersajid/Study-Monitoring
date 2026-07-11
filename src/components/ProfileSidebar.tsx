import React from "react";
import { ScheduleItem, Language } from "../types";
import { Award, CheckCircle, Plus, Flame, Activity, Hourglass } from "lucide-react";
import { motion } from "motion/react";

interface ProfileSidebarProps {
  schedule: ScheduleItem[];
  onOpenCreate: () => void;
  translations: any;
  language: Language;
}

export const ProfileSidebar: React.FC<ProfileSidebarProps> = ({
  schedule,
  onOpenCreate,
  translations,
  language
}) => {
  // Calculations based on actual schedule array
  const totalTasks = schedule.length;
  const completedTasks = schedule.filter((item) => item.isCompleted).length;
  const completionPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Let's calculate total walk duration (dynamic based on whether walking/ielts items are completed, e.g. item 12 adds 90 mins or we count 90 mins)
  // Walk duration is: item 12 is 90 mins (which includes 15 mins spine relaxation). Let's say we have 90 mins of outdoor walking / IELTS speaking if completed.
  // Or we can dynamically sum up the items with walking or ielts category when they are completed.
  const walkTime = schedule
    .filter((item) => item.isCompleted && (item.title.toLowerCase().includes("walk") || item.category === "ielts"))
    .reduce((acc, item) => {
      // Parse duration from time string e.g., "05:20 PM - 06:50 PM"
      // If we cannot parse, default to 30 mins per completed task
      return acc + 30; // assume 30 minutes of walking/cardio effort per completed task
    }, 0);

  // Spinal rests completed
  const spinalRestsCompleted = schedule.filter((item) => item.isCompleted && item.category === "rest").length;
  const spinalRestsTotal = schedule.filter((item) => item.category === "rest").length;

  return (
    <div className="w-full space-y-6 lg:sticky lg:top-24">
      {/* Profile Card */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
        <div className="absolute top-0 right-0 h-24 w-24 rounded-bl-full bg-indigo-500/10 blur-xl"></div>
        <div className="absolute -bottom-4 -left-4 h-20 w-20 rounded-tr-full bg-emerald-500/5 blur-xl"></div>

        {/* Header Avatar Info */}
        <div className="relative flex items-center space-x-4">
          <div className="relative">
            <div className="h-16 w-16 overflow-hidden rounded-2xl bg-slate-800 border-2 border-indigo-500/40 p-0.5 shadow-md">
              <div className="flex h-full w-full items-center justify-center rounded-[12px] bg-slate-950 text-white font-sans font-black text-xl tracking-wider">
                BOSS
              </div>
            </div>
            <div className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-[10px] text-white font-bold shadow-lg shadow-emerald-500/20">
              <Award className="h-3 w-3" />
            </div>
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold tracking-widest text-emerald-400 uppercase">
              {translations.role}
            </span>
            <h3 className="font-sans text-lg font-bold text-white tracking-tight">
              Sajid Net
            </h3>
            <p className="text-xs text-slate-400 font-medium">
              developersajid.net@gmail.com
            </p>
          </div>
        </div>

        {/* Custom Progress Gauge Circle */}
        <div className="my-6 flex items-center justify-center">
          <div className="relative flex items-center justify-center">
            {/* SVG Progress Circle */}
            <svg className="h-32 w-32 transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="54"
                className="stroke-slate-800"
                strokeWidth="8"
                fill="transparent"
              />
              <motion.circle
                cx="64"
                cy="64"
                r="54"
                className="stroke-emerald-400"
                strokeWidth="8"
                fill="transparent"
                strokeDasharray={339.2} // 2 * PI * r (54)
                initial={{ strokeDashoffset: 339.2 }}
                animate={{ strokeDashoffset: 339.2 - (339.2 * completionPercentage) / 100 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-mono font-extrabold text-white">
                {completionPercentage}%
              </span>
              <span className="text-[9px] font-bold tracking-widest text-slate-400 uppercase">
                {translations.activeProgress}
              </span>
            </div>
          </div>
        </div>

        {/* Horizontal Micro-analytics Counters */}
        <div className="grid grid-cols-3 gap-2 border-t border-slate-800/80 pt-4 text-center">
          <div className="rounded-xl bg-slate-950/40 p-2.5 border border-slate-800/40 hover:border-slate-800 transition-all">
            <CheckCircle className="mx-auto h-4 w-4 text-emerald-400 mb-1" />
            <div className="text-xs font-mono font-bold text-white">
              {completedTasks}/{totalTasks}
            </div>
            <div className="text-[9px] font-semibold text-slate-400 truncate">
              {translations.statsCompleted}
            </div>
          </div>

          <div className="rounded-xl bg-slate-950/40 p-2.5 border border-slate-800/40 hover:border-slate-800 transition-all">
            <Activity className="mx-auto h-4 w-4 text-indigo-400 mb-1" />
            <div className="text-xs font-mono font-bold text-white">
              {walkTime} {language === "bn" ? "মি" : "m"}
            </div>
            <div className="text-[9px] font-semibold text-slate-400 truncate">
              {translations.statsWalkTime}
            </div>
          </div>

          <div className="rounded-xl bg-slate-950/40 p-2.5 border border-slate-800/40 hover:border-slate-800 transition-all">
            <Hourglass className="mx-auto h-4 w-4 text-amber-400 mb-1" />
            <div className="text-xs font-mono font-bold text-white">
              {spinalRestsCompleted}/{spinalRestsTotal}
            </div>
            <div className="text-[9px] font-semibold text-slate-400 truncate">
              {translations.statsSpinalRests}
            </div>
          </div>
        </div>
      </div>

      {/* Trigger Button - Spawn Task Creator overlay */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onOpenCreate}
        className="flex w-full items-center justify-center space-x-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-indigo-600 px-5 py-3.5 font-sans text-sm font-bold text-white shadow-lg shadow-indigo-500/10 hover:shadow-indigo-500/20 hover:brightness-110 transition-all"
      >
        <Plus className="h-4.5 w-4.5" />
        <span>{translations.btnCreateTask}</span>
      </motion.button>

      {/* Side Quick Health Indicator */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4.5 text-center">
        <div className="flex items-center space-x-2 text-left">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
            <Flame className="h-4 w-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-200">
              {language === "en"
                ? "Daily Spine Preservation"
                : language === "bn"
                ? "দৈনিক মেরুদণ্ড সুরক্ষা"
                : "日常脊椎ケア規律"}
            </h4>
            <p className="text-[10px] text-slate-400 mt-0.5">
              {language === "en"
                ? "Every 45m desk work demands 15m rest."
                : language === "bn"
                ? "প্রতি ৪৫ মিনিট কাজের পর ১৫ মিনিট বিশ্রাম আবশ্যক।"
                : "45分のデスクワークごとに15分の臥位休息。"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
