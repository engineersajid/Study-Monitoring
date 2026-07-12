import React, { useEffect, useState } from "react";
import { Clock } from "lucide-react";

interface TimeRangePickerProps {
  value: string;
  onChange: (newValue: string) => void;
  language?: string;
}

export const TimeRangePicker: React.FC<TimeRangePickerProps> = ({
  value,
  onChange,
  language = "en",
}) => {
  const hours = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0"));
  const minutes = Array.from({ length: 12 }, (_, i) => String(i * 5).padStart(2, "0")); // 5-minute intervals are clean, but let's support any parsed minute too
  const periods = ["AM", "PM"];

  // Parse initial values
  const parseTimeRange = (timeStr: string) => {
    const defaultVal = {
      startHour: "08",
      startMinute: "00",
      startPeriod: "AM",
      endHour: "09",
      endMinute: "00",
      endPeriod: "AM",
    };

    if (!timeStr) return defaultVal;

    // Matches standard formats like "04:30 AM - 05:15 AM" or "04:30AM-05:15AM"
    const match = timeStr.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)\s*-\s*(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
    if (!match) return defaultVal;

    return {
      startHour: match[1].padStart(2, "0"),
      startMinute: match[2],
      startPeriod: match[3].toUpperCase(),
      endHour: match[4].padStart(2, "0"),
      endMinute: match[5],
      endPeriod: match[6].toUpperCase(),
    };
  };

  const parsed = parseTimeRange(value);

  const [startHour, setStartHour] = useState(parsed.startHour);
  const [startMinute, setStartMinute] = useState(parsed.startMinute);
  const [startPeriod, setStartPeriod] = useState(parsed.startPeriod);
  const [endHour, setEndHour] = useState(parsed.endHour);
  const [endMinute, setEndMinute] = useState(parsed.endMinute);
  const [endPeriod, setEndPeriod] = useState(parsed.endPeriod);

  // Sync internal state when external value changes (e.g. when loading a new edit item)
  useEffect(() => {
    const freshParsed = parseTimeRange(value);
    setStartHour(freshParsed.startHour);
    setStartMinute(freshParsed.startMinute);
    setStartPeriod(freshParsed.startPeriod);
    setEndHour(freshParsed.endHour);
    setEndMinute(freshParsed.endMinute);
    setEndPeriod(freshParsed.endPeriod);
  }, [value]);

  // Handle dropdown changes and emit combined string
  const updateTimeRange = (
    sH: string,
    sM: string,
    sP: string,
    eH: string,
    eM: string,
    eP: string
  ) => {
    const formatted = `${sH}:${sM} ${sP} - ${eH}:${eM} ${eP}`;
    onChange(formatted);
  };

  // Ensure custom minutes are present in option list if loaded
  const getMinuteOptions = (currentMin: string) => {
    const opts = [...minutes];
    if (!opts.includes(currentMin)) {
      opts.push(currentMin);
      opts.sort((a, b) => parseInt(a, 10) - parseInt(b, 10));
    }
    return opts;
  };

  const startMinOpts = getMinuteOptions(startMinute);
  const endMinOpts = getMinuteOptions(endMinute);

  return (
    <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/40 p-3">
      {/* Time Picker Columns */}
      <div className="grid grid-cols-2 gap-3">
        {/* Start Time Selectors */}
        <div className="space-y-1">
          <span className="text-[9px] font-bold tracking-wider text-indigo-400 uppercase">
            {language === "bn" ? "শুরুর সময়" : language === "ja" ? "開始時間" : "Start Time"}
          </span>
          <div className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-950 p-1.5">
            <select
              value={startHour}
              onChange={(e) => {
                const val = e.target.value;
                setStartHour(val);
                updateTimeRange(val, startMinute, startPeriod, endHour, endMinute, endPeriod);
              }}
              className="flex-1 bg-transparent text-xs font-semibold text-white outline-none cursor-pointer focus:text-indigo-400"
            >
              {hours.map((h) => (
                <option key={h} value={h} className="bg-slate-900 text-white">
                  {h}
                </option>
              ))}
            </select>
            <span className="text-slate-600 text-xs font-bold">:</span>
            <select
              value={startMinute}
              onChange={(e) => {
                const val = e.target.value;
                setStartMinute(val);
                updateTimeRange(startHour, val, startPeriod, endHour, endMinute, endPeriod);
              }}
              className="flex-1 bg-transparent text-xs font-semibold text-white outline-none cursor-pointer focus:text-indigo-400"
            >
              {startMinOpts.map((m) => (
                <option key={m} value={m} className="bg-slate-900 text-white">
                  {m}
                </option>
              ))}
            </select>
            <select
              value={startPeriod}
              onChange={(e) => {
                const val = e.target.value;
                setStartPeriod(val);
                updateTimeRange(startHour, startMinute, val, endHour, endMinute, endPeriod);
              }}
              className="bg-transparent text-xs font-bold text-indigo-300 outline-none cursor-pointer focus:text-indigo-400"
            >
              {periods.map((p) => (
                <option key={p} value={p} className="bg-slate-900 text-white font-bold">
                  {p}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* End Time Selectors */}
        <div className="space-y-1">
          <span className="text-[9px] font-bold tracking-wider text-emerald-400 uppercase">
            {language === "bn" ? "শেষের সময়" : language === "ja" ? "終了時間" : "End Time"}
          </span>
          <div className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-950 p-1.5">
            <select
              value={endHour}
              onChange={(e) => {
                const val = e.target.value;
                setEndHour(val);
                updateTimeRange(startHour, startMinute, startPeriod, val, endMinute, endPeriod);
              }}
              className="flex-1 bg-transparent text-xs font-semibold text-white outline-none cursor-pointer focus:text-emerald-400"
            >
              {hours.map((h) => (
                <option key={h} value={h} className="bg-slate-900 text-white">
                  {h}
                </option>
              ))}
            </select>
            <span className="text-slate-600 text-xs font-bold">:</span>
            <select
              value={endMinute}
              onChange={(e) => {
                const val = e.target.value;
                setEndMinute(val);
                updateTimeRange(startHour, startMinute, startPeriod, endHour, val, endPeriod);
              }}
              className="flex-1 bg-transparent text-xs font-semibold text-white outline-none cursor-pointer focus:text-emerald-400"
            >
              {endMinOpts.map((m) => (
                <option key={m} value={m} className="bg-slate-900 text-white">
                  {m}
                </option>
              ))}
            </select>
            <select
              value={endPeriod}
              onChange={(e) => {
                const val = e.target.value;
                setEndPeriod(val);
                updateTimeRange(startHour, startMinute, startPeriod, endHour, endMinute, val);
              }}
              className="bg-transparent text-xs font-bold text-emerald-300 outline-none cursor-pointer focus:text-emerald-400"
            >
              {periods.map((p) => (
                <option key={p} value={p} className="bg-slate-900 text-white font-bold">
                  {p}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Styled text preview of selected time */}
      <div className="flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-800/60 pt-2 px-1">
        <span className="flex items-center gap-1">
          <Clock className="h-3 w-3 text-indigo-400" />
          <span>{language === "bn" ? "নির্ধারিত সময়সীমা:" : language === "ja" ? "設定された時間:" : "Selected Range:"}</span>
        </span>
        <span className="font-mono text-white font-semibold bg-slate-900 px-2 py-0.5 rounded border border-slate-800/40">
          {value || `${startHour}:${startMinute} ${startPeriod} - ${endHour}:${endMinute} ${endPeriod}`}
        </span>
      </div>
    </div>
  );
};
