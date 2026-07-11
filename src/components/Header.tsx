import React from "react";
import { Language, Theme } from "../types";
import { Globe, Shield, Sparkles, BookOpen } from "lucide-react";

interface HeaderProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  translations: any;
  isOnline: boolean;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  isQuranMode: boolean;
  setIsQuranMode: (val: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  setLanguage,
  translations,
  isOnline,
  theme,
  setTheme,
  isQuranMode,
  setIsQuranMode,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/40 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo & Indicators */}
        <div className="flex items-center space-x-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 via-indigo-600 to-amber-500 p-[1.5px] shadow-lg shadow-indigo-500/10">
            <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-slate-900">
              <Sparkles className="h-5 w-5 text-emerald-400" />
            </div>
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="font-sans text-lg font-bold tracking-tight text-white sm:text-xl">
                {translations.appTitle}
              </h1>
              <div className="hidden items-center space-x-1.5 rounded-full bg-slate-900 px-2 py-0.5 text-[10px] font-medium text-emerald-400 border border-emerald-500/20 sm:flex">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>BOSS MODE</span>
              </div>
            </div>
            <p className="hidden text-[11px] font-medium text-slate-400 sm:block">
              {translations.tagline}
            </p>
          </div>
        </div>

        {/* Action Controls & Language Selector */}
        <div className="flex items-center space-x-3">
          {/* AI Core Connectivity Status */}
          <div className="hidden items-center space-x-1.5 rounded-lg bg-slate-900/60 px-2.5 py-1 text-xs border border-slate-800 sm:flex">
            <div className={`h-2 w-2 rounded-full ${isOnline ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500 animate-pulse'}`}></div>
            <span className="text-[11px] font-mono text-slate-300">
              {isOnline ? translations.onlineIndicator : translations.mockIndicator}
            </span>
          </div>

          {/* Theme Selector */}
          <div className="flex items-center space-x-2 bg-slate-900/60 rounded-xl border border-slate-800 p-1.5 px-2">
            <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider mr-1 hidden md:inline">Theme:</span>
            <div className="flex items-center space-x-1.5">
              {(["slate", "emerald", "indigo", "amber", "crimson"] as Theme[]).map((t) => {
                const colorMap = {
                  slate: "bg-slate-500",
                  emerald: "bg-emerald-500",
                  indigo: "bg-indigo-500",
                  amber: "bg-amber-500",
                  crimson: "bg-rose-500",
                };
                return (
                  <button
                    key={t}
                    onClick={() => setTheme(t)}
                    title={`Switch to ${t.toUpperCase()} Theme`}
                    className={`h-3.5 w-3.5 rounded-full transition-all duration-300 ${colorMap[t]} hover:scale-125 cursor-pointer ${
                      theme === t ? "ring-2 ring-white ring-offset-2 ring-offset-slate-950 scale-110" : "opacity-50 hover:opacity-100"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Al-Quran Menu Button */}
          <button
            onClick={() => setIsQuranMode(!isQuranMode)}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border transition-all cursor-pointer text-xs font-semibold ${
              isQuranMode
                ? "bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/20"
                : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white"
            }`}
            title="Read Holy Al-Quran"
          >
            <BookOpen className="h-3.5 w-3.5 text-indigo-400" />
            <span>القرآن</span>
          </button>

          {/* Language Selector Dropdown */}
          <div className="relative flex items-center space-x-1 bg-slate-900 rounded-xl border border-slate-800 p-1 hover:border-slate-700 transition-colors">
            <Globe className="h-3.5 w-3.5 text-slate-400 ml-1.5 mr-0.5" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="bg-transparent text-xs font-semibold text-slate-200 outline-none pr-1.5 py-1 cursor-pointer"
            >
              <option value="en" className="bg-slate-900 text-slate-200">EN</option>
              <option value="bn" className="bg-slate-900 text-slate-200">BN</option>
              <option value="ja" className="bg-slate-900 text-slate-200">JA</option>
            </select>
          </div>
        </div>
      </div>
    </header>
  );
};
