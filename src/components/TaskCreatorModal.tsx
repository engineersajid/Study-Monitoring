import React, { useState } from "react";
import { ScheduleCategory, ScheduleItem, Language } from "../types";
import { X, Clock, Layers, FileText, CheckCircle2, Trash2, Edit2, Check } from "lucide-react";
import { motion } from "motion/react";
import { TimeRangePicker } from "./TimeRangePicker";
import { getOverlappingTasks } from "../utils";

interface TaskCreatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddTask: (task: Omit<ScheduleItem, "id" | "isCompleted">) => void;
  translations: any;
  language: Language;
  customCategories: string[];
  onAddCustomCategory: (cat: string) => void;
  onDeleteCustomCategory: (cat: string) => void;
  onEditCustomCategory: (oldCat: string, newCat: string) => void;
  schedule: ScheduleItem[];
}

export const TaskCreatorModal: React.FC<TaskCreatorModalProps> = ({
  isOpen,
  onClose,
  onAddTask,
  translations,
  language,
  customCategories,
  onAddCustomCategory,
  onDeleteCustomCategory,
  onEditCustomCategory,
  schedule,
}) => {
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("08:00 AM - 09:00 AM");
  const [category, setCategory] = useState<ScheduleCategory>("thesis");
  const [error, setError] = useState("");
  
  // Custom category addition and management states
  const [isAddingCustomCategory, setIsAddingCustomCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [editingCatValue, setEditingCatValue] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError(translations.placeholderTitle);
      return;
    }
    if (!time.trim()) {
      setError(translations.placeholderTime);
      return;
    }

    onAddTask({
      title: title.trim(),
      time: time.trim(),
      category,
    });

    // Reset and close
    setTitle("");
    setTime("08:00 AM - 09:00 AM");
    setCategory("thesis");
    setError("");
    setIsAddingCustomCategory(false);
    setNewCategoryName("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl relative overflow-hidden"
      >
        {/* Glow accent bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 via-indigo-600 to-amber-500"></div>

        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div>
            <h3 className="font-sans text-base font-extrabold text-white">
              {translations.createNewItem}
            </h3>
            <p className="text-[10px] text-slate-400 font-medium">
              {language === "en"
                ? "Integrate a custom workflow node into your 24h schedule tracker"
                : language === "bn"
                ? "আপনার ২৪ ঘন্টার শিডিউল ট্র্যাকারে একটি নতুন কাজের নোড যুক্ত করুন"
                : "24時間スケジュールに新しいタスクを追加します。"}
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {error && (
            <div className="rounded-xl bg-red-500/10 border border-red-500/20 p-3 text-xs text-red-400 font-bold">
              {error}
            </div>
          )}

          {/* Time range */}
          <div>
            <label className="block text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-1.5">
              {translations.timeRange}
            </label>
            <TimeRangePicker value={time} onChange={setTime} language={language} />
          </div>

          {/* Category selection */}
          <div>
            <label className="block text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-1.5">
              {translations.category}
            </label>
            <div className="flex items-center rounded-xl bg-slate-950 border border-slate-800 px-3 py-2.5 focus-within:border-indigo-500 transition-colors">
              <Layers className="h-4.5 w-4.5 text-slate-500 mr-2 shrink-0" />
              <select
                value={category}
                onChange={(e) => {
                  if (e.target.value === "create_new") {
                    setIsAddingCustomCategory(true);
                  } else {
                    setCategory(e.target.value as ScheduleCategory);
                    setIsAddingCustomCategory(false);
                  }
                }}
                className="w-full bg-slate-950 text-xs text-white outline-none cursor-pointer"
              >
                <option value="thesis" className="bg-slate-950 text-slate-200 font-sans">Thesis & ML Model Training</option>
                <option value="prayer" className="bg-slate-950 text-slate-200 font-sans">Prayer & Spiritual</option>
                <option value="rest" className="bg-slate-950 text-slate-200 font-sans">Spine Recovery & Rest (PLID)</option>
                <option value="nutrition" className="bg-slate-950 text-slate-200 font-sans">Optimized Nutrition</option>
                <option value="ielts" className="bg-slate-950 text-slate-200 font-sans">IELTS Self-Study</option>
                <option value="flutter" className="bg-slate-950 text-slate-200 font-sans">Flutter Coding Practice</option>
                {customCategories.map(cat => (
                  <option key={cat} value={cat} className="bg-slate-950 text-slate-200 font-sans">
                    {cat}
                  </option>
                ))}
                <option value="create_new" className="bg-slate-950 text-emerald-400 font-extrabold font-sans">
                  + Create Custom Category
                </option>
              </select>
            </div>

            {/* Custom Category Inline Form & Management */}
            {isAddingCustomCategory && (
              <div className="mt-2.5 space-y-3 rounded-xl bg-slate-950/40 p-3 border border-dashed border-slate-800 animate-fadeIn">
                <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest pb-1 border-b border-slate-900/50">
                  <span>
                    {language === "bn" ? "নতুন ক্যাটেগরি তৈরি" : language === "ja" ? "カスタムカテゴリー作成" : "Create Custom Category"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsAddingCustomCategory(false)}
                    className="text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    placeholder={
                      language === "bn"
                        ? "ক্যাটেগরির নাম লিখুন (যেমন: ব্যায়াম, পড়া)..."
                        : language === "ja"
                        ? "カテゴリー名を入力（例：運動、学習）..."
                        : "Enter custom category name (e.g. Exercise, Reading)..."
                    }
                    className="flex-1 rounded-lg bg-slate-950 border border-slate-800 px-3 py-1.5 text-xs text-white outline-none focus:border-indigo-500 placeholder-slate-650 font-sans"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const cleaned = newCategoryName.trim();
                      if (cleaned) {
                        onAddCustomCategory(cleaned);
                        setCategory(cleaned);
                        setNewCategoryName("");
                      }
                    }}
                    className="rounded-lg bg-indigo-600 hover:bg-indigo-700 px-3 py-1.5 text-xs font-bold text-white transition-all shadow-md shrink-0 cursor-pointer"
                  >
                    {language === "bn" ? "তৈরি" : language === "ja" ? "作成" : "Create"}
                  </button>
                </div>

                {/* List of existing custom categories to edit and delete */}
                {customCategories.length > 0 && (
                  <div className="space-y-2 pt-2 border-t border-slate-900/60">
                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">
                      {language === "bn" ? "বিদ্যমান কাস্টম ক্যাটেগরি সমূহ:" : language === "ja" ? "既存のカスタムカテゴリー:" : "Manage Custom Categories:"}
                    </span>
                    <div className="space-y-1.5 max-h-[140px] overflow-y-auto pr-1">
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
                                className="flex-1 rounded bg-slate-900 border border-slate-700 px-2 py-0.5 text-xs text-white outline-none focus:border-indigo-500 font-sans mr-2"
                                autoFocus
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") {
                                    const cleaned = editingCatValue.trim();
                                    if (cleaned && cleaned !== cat) {
                                      onEditCustomCategory(cat, cleaned);
                                      if (category === cat) {
                                        setCategory(cleaned);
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
                                        if (category === cat) {
                                          setCategory(cleaned);
                                        }
                                        setEditingCatId(null);
                                      } else {
                                        setEditingCatId(null);
                                      }
                                    }}
                                    className="p-1 rounded bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 transition-colors"
                                    title="Save"
                                  >
                                    <Check className="h-3.5 w-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setEditingCatId(null)}
                                    className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 transition-colors"
                                    title="Cancel"
                                  >
                                    <X className="h-3.5 w-3.5" />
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
                                    title="Edit/Rename"
                                  >
                                    <Edit2 className="h-3.5 w-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      onDeleteCustomCategory(cat);
                                      if (category === cat) {
                                        setCategory("general" as any);
                                      }
                                    }}
                                    className="p-1 rounded hover:bg-red-500/10 text-rose-400 transition-colors hover:text-rose-300"
                                    title="Delete"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Objective Title */}
          <div>
            <label className="block text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-1.5">
              {translations.taskTitle}
            </label>
            <div className="flex items-start rounded-xl bg-slate-950 border border-slate-800 p-3 focus-within:border-indigo-500 transition-colors">
              <FileText className="h-4.5 w-4.5 text-slate-500 mr-2 mt-0.5 shrink-0" />
              <textarea
                rows={3}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Specify specific goal objectives, ergonomics, etc..."
                className="w-full bg-transparent text-xs text-white outline-none placeholder-slate-600 resize-none"
              />
            </div>
          </div>

          {/* Live Overlap Warning */}
          {(() => {
            const overlapping = getOverlappingTasks(time, schedule);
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

          {/* Submit Actions */}
          <div className="flex justify-end space-x-2.5 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-slate-800 hover:bg-slate-750 px-4 py-2.5 text-xs font-bold text-slate-300 transition-all"
            >
              {translations.btnCancel}
            </button>
            <button
              type="submit"
              className="flex items-center space-x-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-indigo-600 px-5 py-2.5 text-xs font-bold text-white hover:brightness-110 shadow-lg shadow-indigo-500/10 transition-all"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{translations.btnAdd}</span>
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
