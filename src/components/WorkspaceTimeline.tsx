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
  GripVertical,
  ArrowUpDown,
  Settings,
} from "lucide-react";
import { motion, AnimatePresence, Reorder } from "motion/react";
import { TimeRangePicker } from "./TimeRangePicker";
import { sortScheduleByTime, getOverlappingTasks, getTaskDurationFormatted } from "../utils";

interface WorkspaceTimelineProps {
  schedule: ScheduleItem[];
  setSchedule: React.Dispatch<React.SetStateAction<ScheduleItem[]>>;
  translations: any;
  language: Language;
  customCategories: string[];
  onDeleteCustomCategory: (cat: string) => void;
  onEditCustomCategory: (oldCat: string, newCat: string) => void;
}

// Utility to parse time string e.g. "05:20 PM" into minutes since midnight
const parseTimeToMinutes = (timeStr: string): number => {
  if (!timeStr) return 9999;
  // Match HH:MM AM/PM
  const match = timeStr.match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (match) {
    let hours = parseInt(match[1]);
    const minutes = parseInt(match[2]);
    const ampm = match[3].toUpperCase();
    if (ampm === "PM" && hours !== 12) hours += 12;
    if (ampm === "AM" && hours === 12) hours = 0;
    return hours * 60 + minutes;
  }
  // Try matching just simple HH:MM
  const simpleMatch = timeStr.match(/(\d+):(\d+)/);
  if (simpleMatch) {
    return parseInt(simpleMatch[1]) * 60 + parseInt(simpleMatch[2]);
  }
  return 9999;
};

export const WorkspaceTimeline: React.FC<WorkspaceTimelineProps> = ({
  schedule,
  setSchedule,
  translations,
  language,
  customCategories,
  onDeleteCustomCategory,
  onEditCustomCategory,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editTime, setEditTime] = useState("");
  const [editCategory, setEditCategory] = useState<ScheduleCategory>("thesis");

  const [filter, setFilter] = useState<"all" | ScheduleCategory>("all");
  
  // Custom category management inline states
  const [isManagingCategories, setIsManagingCategories] = useState(false);
  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [editingCatValue, setEditingCatValue] = useState("");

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
      default:
        return <Layers className="h-4 w-4" />;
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
      default:
        return {
          bg: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
          accent: "indigo",
          bullet: "bg-indigo-400 shadow-indigo-400/20",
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
    setSchedule((prev) => {
      const updated = prev.map((item) =>
        item.id === id ? { ...item, title: editTitle, time: editTime, category: editCategory } : item
      );
      return sortScheduleByTime(updated);
    });
    setEditingId(null);
  };

  const cancelEditing = () => {
    setEditingId(null);
  };

  const deleteItem = (id: string) => {
    setSchedule((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSortByTime = () => {
    const sorted = [...schedule].sort((a, b) => {
      const timeA = a.time.split("-")[0].trim();
      const timeB = b.time.split("-")[0].trim();
      return parseTimeToMinutes(timeA) - parseTimeToMinutes(timeB);
    });
    setSchedule(sorted);
  };

  const categories: ("all" | ScheduleCategory)[] = [
    "all",
    "prayer",
    "rest",
    "thesis",
    "nutrition",
    "ielts",
    "flutter",
    ...customCategories,
  ];

  const filteredSchedule = schedule.filter((item) => filter === "all" || item.category === filter);

  return (
    <div className="space-y-6">
      {/* Filters and Actions header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-1.5 rounded-2xl bg-slate-900/60 p-1.5 border border-slate-800">
          {categories.map((cat) => {
            const isActive = filter === cat;
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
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

        {/* Action controls */}
        <button
          onClick={handleSortByTime}
          className="flex items-center space-x-1.5 rounded-xl border border-indigo-500/20 bg-indigo-500/10 hover:bg-indigo-500/20 px-4 py-2 text-xs font-bold text-indigo-400 transition-all cursor-pointer shadow-md shrink-0"
          title="Sort all tasks chronologically based on their start time"
        >
          <ArrowUpDown className="h-3.5 w-3.5" />
          <span>{language === "bn" ? "সময় অনুযায়ী সাজান" : "Sort by Time"}</span>
        </button>
      </div>

      {filter === "all" && (
        <div className="text-[10px] font-mono text-slate-500 flex items-center space-x-1.5 bg-slate-900/15 border border-slate-850 px-3 py-1.5 rounded-xl w-fit">
          <GripVertical className="h-3.5 w-3.5 text-slate-400" />
          <span>{language === "bn" ? "কাজগুলো মাউস দিয়ে ড্র্যাগ (drag) করে উপরে নিচে সাজাতে পারবেন" : "You can drag and drop items to custom reorder them"}</span>
        </div>
      )}

      {/* Timeline Tree Node */}
      <div className="relative border-l-2 border-slate-850 ml-3 pl-6">
        {filter === "all" ? (
          <Reorder.Group
            values={schedule}
            onReorder={setSchedule}
            className="space-y-6"
          >
            <AnimatePresence initial={false}>
              {filteredSchedule.map((item, index) => {
                const isEditing = editingId === item.id;
                const style = getCategoryStyles(item.category);

                return (
                  <Reorder.Item
                    key={item.id}
                    value={item}
                    dragListener={!isEditing}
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
                              <TimeRangePicker value={editTime} onChange={setEditTime} language={language} />
                            </div>

                            {/* Category selection */}
                            <div>
                              <label className="block text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-1">
                                {translations.category}
                              </label>
                              <div className="flex items-center rounded-xl bg-slate-950 border border-slate-800 px-3 py-2">
                                <Layers className="h-4 w-4 text-slate-500 mr-2 shrink-0" />
                                <select
                                  value={editCategory}
                                  onChange={(e) => setEditCategory(e.target.value as ScheduleCategory)}
                                  className="w-full bg-slate-950 text-xs text-white outline-none cursor-pointer"
                                  id="select-category-drag"
                                >
                                  <option value="prayer" className="bg-slate-950 text-slate-200 font-sans">Prayer & Spiritual</option>
                                  <option value="rest" className="bg-slate-950 text-slate-200 font-sans">Spine Recovery & Rest</option>
                                  <option value="thesis" className="bg-slate-950 text-slate-200 font-sans">Thesis & ML Training</option>
                                  <option value="nutrition" className="bg-slate-950 text-slate-200 font-sans">Optimized Nutrition</option>
                                  <option value="ielts" className="bg-slate-950 text-slate-200 font-sans">IELTS Self-Study</option>
                                  <option value="flutter" className="bg-slate-950 text-slate-200 font-sans">Flutter Practice</option>
                                  {customCategories.map(cat => (
                                    <option key={cat} value={cat} className="bg-slate-950 text-slate-200 font-sans">{cat}</option>
                                  ))}
                                </select>
                                <button
                                  type="button"
                                  onClick={() => setIsManagingCategories(!isManagingCategories)}
                                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-400 transition-colors ml-2 shrink-0"
                                  title="Manage Categories"
                                >
                                  <Settings className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Custom Category Management Panel */}
                          {isManagingCategories && (
                            <div className="rounded-xl bg-slate-950/60 p-3 border border-dashed border-slate-800 space-y-2.5 animate-fadeIn">
                              <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest pb-1 border-b border-slate-900/60">
                                <span>{language === "bn" ? "কাস্টম ক্যাটেগরি সংশোধন/মুছে ফেলা" : language === "ja" ? "カスタムカテゴリー管理" : "Manage Custom Categories"}</span>
                                <button
                                  type="button"
                                  onClick={() => setIsManagingCategories(false)}
                                  className="text-slate-500 hover:text-slate-300 transition-colors"
                                >
                                  <X className="h-3 w-3" />
                                </button>
                              </div>
                              
                              {customCategories.length > 0 ? (
                                <div className="space-y-1.5 max-h-[120px] overflow-y-auto pr-1">
                                  {customCategories.map((cat) => {
                                    const isThisEditing = editingCatId === cat;
                                    return (
                                      <div
                                        key={cat}
                                        className="flex items-center justify-between rounded-lg bg-slate-950 border border-slate-800/80 px-2.5 py-1.5 text-xs text-slate-300"
                                      >
                                        {isThisEditing ? (
                                          <input
                                            type="text"
                                            value={editingCatValue}
                                            onChange={(e) => setEditingCatValue(e.target.value)}
                                            className="flex-1 rounded bg-slate-900 border border-slate-750 px-2 py-0.5 text-xs text-white outline-none focus:border-indigo-500 font-sans mr-2"
                                            autoFocus
                                            onKeyDown={(e) => {
                                              if (e.key === "Enter") {
                                                const cleaned = editingCatValue.trim();
                                                if (cleaned && cleaned !== cat) {
                                                  onEditCustomCategory(cat, cleaned);
                                                  if (editCategory === cat) {
                                                    setEditCategory(cleaned as any);
                                                  }
                                                  setEditingCatId(null);
                                                }
                                              }
                                            }}
                                          />
                                        ) : (
                                          <span className="font-sans font-semibold truncate max-w-[150px]">{cat}</span>
                                        )}

                                        <div className="flex items-center space-x-1 shrink-0">
                                          {isThisEditing ? (
                                            <>
                                              <button
                                                type="button"
                                                onClick={() => {
                                                  const cleaned = editingCatValue.trim();
                                                  if (cleaned && cleaned !== cat) {
                                                    onEditCustomCategory(cat, cleaned);
                                                    if (editCategory === cat) {
                                                      setEditCategory(cleaned as any);
                                                    }
                                                    setEditingCatId(null);
                                                  } else {
                                                    setEditingCatId(null);
                                                  }
                                                }}
                                                className="p-1 rounded bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 transition-colors"
                                              >
                                                <Check className="h-3 w-3" />
                                              </button>
                                              <button
                                                type="button"
                                                onClick={() => setEditingCatId(null)}
                                                className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 transition-colors"
                                              >
                                                <X className="h-3 w-3" />
                                              </button>
                                            </>
                                          ) : (
                                            <>
                                              <button
                                                type="button"
                                                onClick={() => {
                                                  setEditingCatId(cat);
                                                  setEditingCatValue(cat);
                                                }}
                                                className="p-1 rounded hover:bg-slate-800 text-indigo-400 transition-colors hover:text-indigo-300"
                                                title="Rename"
                                              >
                                                <Edit2 className="h-3 w-3" />
                                              </button>
                                              <button
                                                type="button"
                                                onClick={() => {
                                                  onDeleteCustomCategory(cat);
                                                  if (editCategory === cat) {
                                                    setEditCategory("general" as any);
                                                  }
                                                }}
                                                className="p-1 rounded hover:bg-red-500/10 text-rose-400 transition-colors hover:text-rose-300"
                                                title="Delete"
                                              >
                                                <Trash2 className="h-3 w-3" />
                                              </button>
                                            </>
                                          )}
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              ) : (
                                <p className="text-[10px] text-slate-500 italic text-center py-2">
                                  {language === "bn" ? "কোন কাস্টম ক্যাটেগরি নেই" : language === "ja" ? "カスタムカテゴリーはありません" : "No custom categories found"}
                                </p>
                              )}
                            </div>
                          )}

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

                          {/* Live Overlap Warning */}
                          {(() => {
                            const overlapping = getOverlappingTasks(editTime, schedule, item.id);
                            if (overlapping.length === 0) return null;
                            return (
                              <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3 text-xs text-amber-300 flex items-start gap-2.5">
                                <span className="text-amber-400 font-bold text-base select-none">⚠️</span>
                                <div className="space-y-1">
                                  <p className="font-bold text-[11px]">
                                    {language === "bn" ? "সময় ওভারল্যাপ হচ্ছে (মাল্টিটাস্কিং)" : language === "ja" ? "時間重複警告（マルチタスク）" : "Time Overlap Warning (Multitasking)"}
                                  </p>
                                  <p className="text-slate-400 text-[11px] leading-normal">
                                    {language === "bn"
                                      ? "এই নতুন সময়টি নিম্নলিখিত কাজের সাথে ওভারল্যাপ করছে:"
                                      : language === "ja"
                                      ? "この新しい時間は以下のタスクと重複しています:"
                                      : "This new time overlaps with the following scheduled tasks:"}
                                  </p>
                                  <ul className="list-disc pl-4 space-y-0.5 text-slate-300 font-medium text-[11px]">
                                    {overlapping.map((t) => (
                                      <li key={t.id}>
                                        {t.title} <span className="text-slate-500 font-mono text-[9px]">({t.time})</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            );
                          })()}

                          {/* Editing Actions */}
                          <div className="flex justify-end space-x-2">
                            <button
                              onClick={cancelEditing}
                              className="flex items-center space-x-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-bold text-slate-300 hover:bg-slate-750 cursor-pointer"
                            >
                              <X className="h-3.5 w-3.5" />
                              <span>{translations.btnCancel}</span>
                            </button>
                            <button
                              onClick={() => saveEdit(item.id)}
                              className="flex items-center space-x-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-600 cursor-pointer"
                            >
                              <Check className="h-3.5 w-3.5" />
                              <span>{translations.btnSave}</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        /* STANDBY VIEW STATE */
                        <div className="flex items-start justify-between space-x-4">
                          <div className="flex items-start space-x-3 min-w-0">
                            {/* Checkbox and drag handle container */}
                            <div className="flex items-center space-x-2 shrink-0">
                              <div 
                                className="text-slate-600 group-hover:text-slate-400 transition-colors p-1 cursor-grab" 
                                title="Drag to reorder"
                              >
                                <GripVertical className="h-4 w-4" />
                              </div>
                              <button
                                onClick={() => handleToggleCompleted(item.id)}
                                className={`flex h-5 w-5 items-center justify-center rounded-lg border transition-all duration-200 cursor-pointer ${
                                  item.isCompleted
                                    ? "bg-emerald-500 border-emerald-400 text-white shadow-md shadow-emerald-500/20"
                                    : "border-slate-700 bg-slate-950 hover:border-indigo-500"
                                }`}
                              >
                                {item.isCompleted && <Check className="h-3 w-3" />}
                              </button>
                            </div>

                            <div className="space-y-1.5 min-w-0">
                              {/* Node Time range and category node */}
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-mono text-xs font-bold tracking-wide text-slate-300">
                                  {item.time}
                                </span>
                                {getTaskDurationFormatted(item.time, language) && (
                                  <span className="inline-flex items-center rounded-md bg-indigo-500/10 border border-indigo-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-indigo-300 gap-1">
                                    <Clock className="h-2.5 w-2.5" />
                                    {getTaskDurationFormatted(item.time, language)}
                                  </span>
                                )}
                                <span
                                  className={`flex items-center space-x-1 rounded-full border px-2 py-0.5 text-[10px] font-bold ${style.bg}`}
                                >
                                  {getCategoryIcon(item.category)}
                                  <span className="capitalize">
                                    {translations[`cat_${item.category}`] || item.category}
                                  </span>
                                </span>
                              </div>

                              {/* Primary Objective title */}
                              <p
                                className={`font-sans text-sm font-semibold leading-relaxed transition-all truncate-3-lines ${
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
                          <div className="flex items-center space-x-1.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                            <button
                              onClick={() => startEditing(item)}
                              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
                              title={translations.btnEdit}
                            >
                              <Edit2 className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => deleteItem(item.id)}
                              className="rounded-lg p-1.5 text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-colors cursor-pointer"
                              title={translations.btnDelete}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </Reorder.Item>
                );
              })}
            </AnimatePresence>
          </Reorder.Group>
        ) : (
          <div className="space-y-6">
            <AnimatePresence initial={false}>
              {filteredSchedule.map((item, index) => {
                const isEditing = editingId === item.id;
                const style = getCategoryStyles(item.category);

                return (
                  <div
                    key={item.id}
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
                              <TimeRangePicker value={editTime} onChange={setEditTime} language={language} />
                            </div>

                            {/* Category selection */}
                            <div>
                              <label className="block text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-1">
                                {translations.category}
                              </label>
                              <div className="flex items-center rounded-xl bg-slate-950 border border-slate-800 px-3 py-2">
                                <Layers className="h-4 w-4 text-slate-500 mr-2 shrink-0" />
                                <select
                                  value={editCategory}
                                  onChange={(e) => setEditCategory(e.target.value as ScheduleCategory)}
                                  className="w-full bg-slate-950 text-xs text-white outline-none cursor-pointer"
                                  id="select-category-filter"
                                >
                                  <option value="prayer" className="bg-slate-950 text-slate-200 font-sans">Prayer & Spiritual</option>
                                  <option value="rest" className="bg-slate-950 text-slate-200 font-sans">Spine Recovery & Rest</option>
                                  <option value="thesis" className="bg-slate-950 text-slate-200 font-sans">Thesis & ML Training</option>
                                  <option value="nutrition" className="bg-slate-950 text-slate-200 font-sans">Optimized Nutrition</option>
                                  <option value="ielts" className="bg-slate-950 text-slate-200 font-sans">IELTS Self-Study</option>
                                  <option value="flutter" className="bg-slate-950 text-slate-200 font-sans">Flutter Practice</option>
                                  {customCategories.map(cat => (
                                    <option key={cat} value={cat} className="bg-slate-950 text-slate-200 font-sans">{cat}</option>
                                  ))}
                                </select>
                                <button
                                  type="button"
                                  onClick={() => setIsManagingCategories(!isManagingCategories)}
                                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-400 transition-colors ml-2 shrink-0"
                                  title="Manage Categories"
                                >
                                  <Settings className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Custom Category Management Panel */}
                          {isManagingCategories && (
                            <div className="rounded-xl bg-slate-950/60 p-3 border border-dashed border-slate-800 space-y-2.5 animate-fadeIn">
                              <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest pb-1 border-b border-slate-900/60">
                                <span>{language === "bn" ? "কাস্টম ক্যাটেগরি সংশোধন/মুছে ফেলা" : language === "ja" ? "カスタムカテゴリー管理" : "Manage Custom Categories"}</span>
                                <button
                                  type="button"
                                  onClick={() => setIsManagingCategories(false)}
                                  className="text-slate-500 hover:text-slate-300 transition-colors"
                                >
                                  <X className="h-3 w-3" />
                                </button>
                              </div>
                              
                              {customCategories.length > 0 ? (
                                <div className="space-y-1.5 max-h-[120px] overflow-y-auto pr-1">
                                  {customCategories.map((cat) => {
                                    const isThisEditing = editingCatId === cat;
                                    return (
                                      <div
                                        key={cat}
                                        className="flex items-center justify-between rounded-lg bg-slate-950 border border-slate-800/80 px-2.5 py-1.5 text-xs text-slate-300"
                                      >
                                        {isThisEditing ? (
                                          <input
                                            type="text"
                                            value={editingCatValue}
                                            onChange={(e) => setEditingCatValue(e.target.value)}
                                            className="flex-1 rounded bg-slate-900 border border-slate-750 px-2 py-0.5 text-xs text-white outline-none focus:border-indigo-500 font-sans mr-2"
                                            autoFocus
                                            onKeyDown={(e) => {
                                              if (e.key === "Enter") {
                                                const cleaned = editingCatValue.trim();
                                                if (cleaned && cleaned !== cat) {
                                                  onEditCustomCategory(cat, cleaned);
                                                  if (editCategory === cat) {
                                                    setEditCategory(cleaned as any);
                                                  }
                                                  setEditingCatId(null);
                                                }
                                              }
                                            }}
                                          />
                                        ) : (
                                          <span className="font-sans font-semibold truncate max-w-[150px]">{cat}</span>
                                        )}

                                        <div className="flex items-center space-x-1 shrink-0">
                                          {isThisEditing ? (
                                            <>
                                              <button
                                                type="button"
                                                onClick={() => {
                                                  const cleaned = editingCatValue.trim();
                                                  if (cleaned && cleaned !== cat) {
                                                    onEditCustomCategory(cat, cleaned);
                                                    if (editCategory === cat) {
                                                      setEditCategory(cleaned as any);
                                                    }
                                                    setEditingCatId(null);
                                                  } else {
                                                    setEditingCatId(null);
                                                  }
                                                }}
                                                className="p-1 rounded bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 transition-colors"
                                              >
                                                <Check className="h-3 w-3" />
                                              </button>
                                              <button
                                                type="button"
                                                onClick={() => setEditingCatId(null)}
                                                className="p-1 rounded bg-slate-800 hover:bg-slate-750 text-slate-400 transition-colors"
                                              >
                                                <X className="h-3 w-3" />
                                              </button>
                                            </>
                                          ) : (
                                            <>
                                              <button
                                                type="button"
                                                onClick={() => {
                                                  setEditingCatId(cat);
                                                  setEditingCatValue(cat);
                                                }}
                                                className="p-1 rounded hover:bg-slate-800 text-indigo-400 transition-colors hover:text-indigo-300"
                                                title="Rename"
                                              >
                                                <Edit2 className="h-3 w-3" />
                                              </button>
                                              <button
                                                type="button"
                                                onClick={() => {
                                                  onDeleteCustomCategory(cat);
                                                  if (editCategory === cat) {
                                                    setEditCategory("general" as any);
                                                  }
                                                }}
                                                className="p-1 rounded hover:bg-red-500/10 text-rose-400 transition-colors hover:text-rose-300"
                                                title="Delete"
                                              >
                                                <Trash2 className="h-3 w-3" />
                                              </button>
                                            </>
                                          )}
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              ) : (
                                <p className="text-[10px] text-slate-500 italic text-center py-2">
                                  {language === "bn" ? "কোন কাস্টম ক্যাটেগরি নেই" : language === "ja" ? "カスタムカテゴリーはありません" : "No custom categories found"}
                                </p>
                              )}
                            </div>
                          )}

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

                          {/* Live Overlap Warning */}
                          {(() => {
                            const overlapping = getOverlappingTasks(editTime, schedule, item.id);
                            if (overlapping.length === 0) return null;
                            return (
                              <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3 text-xs text-amber-300 flex items-start gap-2.5">
                                <span className="text-amber-400 font-bold text-base select-none">⚠️</span>
                                <div className="space-y-1">
                                  <p className="font-bold text-[11px]">
                                    {language === "bn" ? "সময় ওভারল্যাপ হচ্ছে (মাল্টিটাস্কিং)" : language === "ja" ? "時間重複警告（マルチタスク）" : "Time Overlap Warning (Multitasking)"}
                                  </p>
                                  <p className="text-slate-400 text-[11px] leading-normal">
                                    {language === "bn"
                                      ? "এই নতুন সময়টি নিম্নলিখিত কাজের সাথে ওভারল্যাপ করছে:"
                                      : language === "ja"
                                      ? "この新しい時間は以下のタスクと重複しています:"
                                      : "This new time overlaps with the following scheduled tasks:"}
                                  </p>
                                  <ul className="list-disc pl-4 space-y-0.5 text-slate-300 font-medium text-[11px]">
                                    {overlapping.map((t) => (
                                      <li key={t.id}>
                                        {t.title} <span className="text-slate-500 font-mono text-[9px]">({t.time})</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            );
                          })()}

                          {/* Editing Actions */}
                          <div className="flex justify-end space-x-2">
                            <button
                              onClick={cancelEditing}
                              className="flex items-center space-x-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-bold text-slate-300 hover:bg-slate-750 cursor-pointer"
                            >
                              <X className="h-3.5 w-3.5" />
                              <span>{translations.btnCancel}</span>
                            </button>
                            <button
                              onClick={() => saveEdit(item.id)}
                              className="flex items-center space-x-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-600 cursor-pointer"
                            >
                              <Check className="h-3.5 w-3.5" />
                              <span>{translations.btnSave}</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        /* STANDBY VIEW STATE */
                        <div className="flex items-start justify-between space-x-4">
                          <div className="flex items-start space-x-3 min-w-0">
                            {/* Checkbox */}
                            <div className="flex items-center shrink-0">
                              <button
                                onClick={() => handleToggleCompleted(item.id)}
                                className={`flex h-5 w-5 items-center justify-center rounded-lg border transition-all duration-200 cursor-pointer ${
                                  item.isCompleted
                                    ? "bg-emerald-500 border-emerald-400 text-white shadow-md shadow-emerald-500/20"
                                    : "border-slate-700 bg-slate-950 hover:border-indigo-500"
                                }`}
                              >
                                {item.isCompleted && <Check className="h-3 w-3" />}
                              </button>
                            </div>

                            <div className="space-y-1.5 min-w-0">
                              {/* Node Time range and category node */}
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-mono text-xs font-bold tracking-wide text-slate-300">
                                  {item.time}
                                </span>
                                {getTaskDurationFormatted(item.time, language) && (
                                  <span className="inline-flex items-center rounded-md bg-indigo-500/10 border border-indigo-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-indigo-300 gap-1">
                                    <Clock className="h-2.5 w-2.5" />
                                    {getTaskDurationFormatted(item.time, language)}
                                  </span>
                                )}
                                <span
                                  className={`flex items-center space-x-1 rounded-full border px-2 py-0.5 text-[10px] font-bold ${style.bg}`}
                                >
                                  {getCategoryIcon(item.category)}
                                  <span className="capitalize">
                                    {translations[`cat_${item.category}`] || item.category}
                                  </span>
                                </span>
                              </div>

                              {/* Primary Objective title */}
                              <p
                                className={`font-sans text-sm font-semibold leading-relaxed transition-all truncate-3-lines ${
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
                          <div className="flex items-center space-x-1.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                            <button
                              onClick={() => startEditing(item)}
                              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
                              title={translations.btnEdit}
                            >
                              <Edit2 className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => deleteItem(item.id)}
                              className="rounded-lg p-1.5 text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-colors cursor-pointer"
                              title={translations.btnDelete}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </AnimatePresence>
          </div>
        )}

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
