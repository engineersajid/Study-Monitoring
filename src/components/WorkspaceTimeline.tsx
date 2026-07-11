import React, { useState } from "react";
import { ScheduleItem, ScheduleCategory, Language } from "../types";
import {
  Compass,
  HeartPulse,
  GraduationCap,
  Utensils,
  BookOpen,
  Code,
  Edit2,
  Trash2,
  Check,
  X,
  Plus,
  Clock,
  Layers,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface WorkspaceTimelineProps {
  schedule: ScheduleItem[];
  setSchedule: React.Dispatch<React.SetStateAction<ScheduleItem[]>>;
  translations: any;
  language: Language;
}

export const WorkspaceTimeline: React.FC<WorkspaceTimelineProps> = ({
  schedule,
  setSchedule,
  translations,
  language,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editTime, setEditTime] = useState("");
  const [editCategory, setEditCategory] = useState<ScheduleCategory>("thesis");

  const [filter, setFilter] = useState<"all" | ScheduleCategory>("all");

  const getCategoryIcon = (category: ScheduleCategory) => {
    switch (category) {
      case "prayer":
        return <Compass className="h-4 w-4" />;
      case "rest":
        return <HeartPulse className="h-4 w-4" />;
      case "thesis":
        return <GraduationCap className="h-4 w-4" />;
      case "nutrition":
        return <Utensils className="h-4 w-4" />;
      case "ielts":
        return <BookOpen className="h-4 w-4" />;
      case "flutter":
        return <Code className="h-4 w-4" />;
    }
  };

  const getCategoryStyles = (category: ScheduleCategory) => {
    switch (category) {
      case "prayer":
        return {
          bg: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
          accent: "indigo",
          bullet: "bg-indigo-400 shadow-indigo-400/20",
        };
      case "rest":
        return {
          bg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
          accent: "emerald",
          bullet: "bg-emerald-400 shadow-emerald-400/20",
        };
      case "thesis":
        return {
          bg: "bg-blue-500/10 text-blue-400 border-blue-500/20",
          accent: "blue",
          bullet: "bg-blue-400 shadow-blue-400/20",
        };
      case "nutrition":
        return {
          bg: "bg-amber-500/10 text-amber-400 border-amber-500/20",
          accent: "amber",
          bullet: "bg-amber-400 shadow-amber-400/20",
        };
      case "ielts":
        return {
          bg: "bg-purple-500/10 text-purple-400 border-purple-500/20",
          accent: "purple",
          bullet: "bg-purple-400 shadow-purple-400/20",
        };
      case "flutter":
        return {
          bg: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
          accent: "cyan",
          bullet: "bg-cyan-400 shadow-cyan-400/20",
        };
    }
  };

  const handleToggleCompleted = (id: string) => {
    setSchedule((prev) =>
      prev.map((item) => (item.id === id ? { ...item, isCompleted: !item.isCompleted } : item))
    );
  };

  const startEditing = (item: ScheduleItem) => {
    setEditingId(item.id);
    setEditTitle(item.title);
    setEditTime(item.time);
    setEditCategory(item.category);
  };

  const saveEdit = (id: string) => {
    if (!editTitle.trim()) return;
    setSchedule((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, title: editTitle, time: editTime, category: editCategory } : item
      )
    );
    setEditingId(null);
  };

  const cancelEditing = () => {
    setEditingId(null);
  };

  const deleteItem = (id: string) => {
    setSchedule((prev) => prev.filter((item) => item.id !== id));
  };

  const categories: ("all" | ScheduleCategory)[] = ["all", "prayer", "rest", "thesis", "nutrition", "ielts", "flutter"];

  const filteredSchedule = schedule.filter((item) => filter === "all" || item.category === filter);

  return (
    <div className="space-y-6">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-1.5 rounded-2xl bg-slate-900/60 p-1.5 border border-slate-800">
        {categories.map((cat) => {
          const isActive = filter === cat;
          return (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
                isActive
                  ? "bg-slate-800 text-white shadow-md border border-slate-700/50"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
              }`}
            >
              {cat === "all"
                ? language === "en"
                  ? "All Cycle Nodes"
                  : language === "bn"
                  ? "সব কাজ"
                  : "全てのサイクル"
                : translations[`cat_${cat}`] || cat}
            </button>
          );
        })}
      </div>

      {/* Timeline Tree Node */}
      <div className="relative border-l-2 border-slate-850 ml-3 pl-6 space-y-6">
        <AnimatePresence initial={false}>
          {filteredSchedule.map((item, index) => {
            const isEditing = editingId === item.id;
            const style = getCategoryStyles(item.category);

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="relative group"
              >
                {/* Visual Connector Dot */}
                <div
                  className={`absolute -left-[31px] top-1.5 h-4 w-4 rounded-full border-2 border-slate-950 flex items-center justify-center transition-all ${style.bullet}`}
                >
                  {item.isCompleted && (
                    <div className="h-1.5 w-1.5 rounded-full bg-slate-950"></div>
                  )}
                </div>

                {/* Main Node Card */}
                <div
                  className={`rounded-2xl border bg-slate-900/45 p-5 transition-all duration-300 hover:bg-slate-900/80 ${
                    item.isCompleted
                      ? "border-emerald-500/10 opacity-75 shadow-lg shadow-emerald-500/2"
                      : "border-slate-800/80 shadow-md hover:border-slate-800"
                  }`}
                >
                  {isEditing ? (
                    /* EDIT STATE */
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {/* Time edit input */}
                        <div>
                          <label className="block text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-1">
                            {translations.timeRange}
                          </label>
                          <div className="flex items-center rounded-xl bg-slate-950 border border-slate-800 px-3 py-2">
                            <Clock className="h-4 w-4 text-slate-500 mr-2" />
                            <input
                              type="text"
                              value={editTime}
                              onChange={(e) => setEditTime(e.target.value)}
                              className="w-full bg-transparent text-xs text-white outline-none"
                              placeholder="e.g. 05:20 PM - 06:50 PM"
                            />
                          </div>
                        </div>

                        {/* Category selection */}
                        <div>
                          <label className="block text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-1">
                            {translations.category}
                          </label>
                          <div className="flex items-center rounded-xl bg-slate-950 border border-slate-800 px-3 py-2">
                            <Layers className="h-4 w-4 text-slate-500 mr-2" />
                            <select
                              value={editCategory}
                              onChange={(e) => setEditCategory(e.target.value as ScheduleCategory)}
                              className="w-full bg-transparent text-xs text-white outline-none cursor-pointer"
                            >
                              <option value="prayer">Prayer & Spiritual</option>
                              <option value="rest">Spine Recovery & Rest</option>
                              <option value="thesis">Thesis & ML Training</option>
                              <option value="nutrition">Optimized Nutrition</option>
                              <option value="ielts">IELTS Self-Study</option>
                              <option value="flutter">Flutter Practice</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      {/* Title edit input */}
                      <div>
                        <label className="block text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-1">
                          {translations.taskTitle}
                        </label>
                        <textarea
                          rows={2}
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3 text-xs text-white outline-none focus:border-indigo-500"
                          placeholder="Task text..."
                        />
                      </div>

                      {/* Editing Actions */}
                      <div className="flex justify-end space-x-2">
                        <button
                          onClick={cancelEditing}
                          className="flex items-center space-x-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-bold text-slate-300 hover:bg-slate-750"
                        >
                          <X className="h-3.5 w-3.5" />
                          <span>{translations.btnCancel}</span>
                        </button>
                        <button
                          onClick={() => saveEdit(item.id)}
                          className="flex items-center space-x-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-600"
                        >
                          <Check className="h-3.5 w-3.5" />
                          <span>{translations.btnSave}</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* STANDBY VIEW STATE */
                    <div className="flex items-start justify-between space-x-4">
                      <div className="flex items-start space-x-4">
                        {/* Custom custom checkbox trigger */}
                        <button
                          onClick={() => handleToggleCompleted(item.id)}
                          className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-lg border transition-all duration-200 ${
                            item.isCompleted
                              ? "bg-emerald-500 border-emerald-400 text-white shadow-md shadow-emerald-500/20"
                              : "border-slate-700 bg-slate-950 hover:border-indigo-500"
                          }`}
                        >
                          {item.isCompleted && <Check className="h-3 w-3" />}
                        </button>

                        <div className="space-y-1.5">
                          {/* Node Time range and category node */}
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs font-bold tracking-wide text-slate-300">
                              {item.time}
                            </span>
                            <span
                              className={`flex items-center space-x-1 rounded-full border px-2 py-0.5 text-[10px] font-bold ${style.bg}`}
                            >
                              {getCategoryIcon(item.category)}
                              <span className="capitalize">
                                {translations[`cat_${item.category}`]}
                              </span>
                            </span>
                          </div>

                          {/* Primary Objective title */}
                          <p
                            className={`font-sans text-sm font-semibold leading-relaxed transition-all ${
                              item.isCompleted
                                ? "text-slate-500 line-through decoration-slate-600"
                                : "text-white"
                            }`}
                          >
                            {item.title}
                          </p>
                        </div>
                      </div>

                      {/* Operation Control menu */}
                      <div className="flex items-center space-x-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => startEditing(item)}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
                          title={translations.btnEdit}
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => deleteItem(item.id)}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-colors"
                          title={translations.btnDelete}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filteredSchedule.length === 0 && (
          <div className="text-center py-12 rounded-2xl border border-slate-800/40 bg-slate-900/20">
            <Layers className="mx-auto h-8 w-8 text-slate-500 mb-3 animate-pulse" />
            <p className="text-xs text-slate-400 font-semibold">
              {language === "en"
                ? "No schedule items in this category node."
                : language === "bn"
                ? "এই ক্যাটাগরিতে কোনো কাজের আইটেম নেই।"
                : "このカテゴリーにはタスクが存在しません。"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
