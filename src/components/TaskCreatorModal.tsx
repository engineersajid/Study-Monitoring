import React, { useState } from "react";
import { ScheduleCategory, ScheduleItem, Language } from "../types";
import { X, Clock, Layers, FileText, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

interface TaskCreatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddTask: (task: Omit<ScheduleItem, "id" | "isCompleted">) => void;
  translations: any;
  language: Language;
}

export const TaskCreatorModal: React.FC<TaskCreatorModalProps> = ({
  isOpen,
  onClose,
  onAddTask,
  translations,
  language,
}) => {
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("");
  const [category, setCategory] = useState<ScheduleCategory>("thesis");
  const [error, setError] = useState("");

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
    setTime("");
    setCategory("thesis");
    setError("");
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
            <div className="flex items-center rounded-xl bg-slate-950 border border-slate-800 px-3 py-2.5 focus-within:border-indigo-500 transition-colors">
              <Clock className="h-4.5 w-4.5 text-slate-500 mr-2 shrink-0" />
              <input
                type="text"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                placeholder="e.g. 08:30 AM - 10:30 AM"
                className="w-full bg-transparent text-xs text-white outline-none placeholder-slate-600"
              />
            </div>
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
                onChange={(e) => setCategory(e.target.value as ScheduleCategory)}
                className="w-full bg-transparent text-xs text-white outline-none cursor-pointer"
              >
                <option value="prayer">Prayer & Spiritual</option>
                <option value="rest">Spine Recovery & Rest (PLID)</option>
                <option value="thesis">Thesis & ML Model Training</option>
                <option value="nutrition">Optimized Nutrition</option>
                <option value="ielts">IELTS Self-Study</option>
                <option value="flutter">Flutter Coding Practice</option>
              </select>
            </div>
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
