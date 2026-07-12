import { ScheduleItem } from "./types";

/**
 * Parses a single time string (e.g., "05:20 PM" or "17:20") into minutes since midnight.
 */
export const parseTimeToMinutes = (timeStr: string): number => {
  if (!timeStr) return 9999;
  const cleaned = timeStr.trim();
  
  // Match HH:MM AM/PM
  const match = cleaned.match(/^(\d+):(\d+)\s*(AM|PM)$/i);
  if (match) {
    let hours = parseInt(match[1], 10);
    const minutes = parseInt(match[2], 10);
    const ampm = match[3].toUpperCase();
    if (ampm === "PM" && hours !== 12) hours += 12;
    if (ampm === "AM" && hours === 12) hours = 0;
    return hours * 60 + minutes;
  }
  
  // Try matching just simple HH:MM
  const simpleMatch = cleaned.match(/^(\d+):(\d+)$/);
  if (simpleMatch) {
    return parseInt(simpleMatch[1], 10) * 60 + parseInt(simpleMatch[2], 10);
  }
  
  return 9999;
};

/**
 * Parses a time range string (e.g., "04:30 AM - 05:15 AM") into start and end minutes since midnight.
 */
export const parseTimeRange = (rangeStr: string): { start: number; end: number } => {
  const defaultVal = { start: 0, end: 0 };
  if (!rangeStr) return defaultVal;

  const parts = rangeStr.split("-");
  if (parts.length < 2) return defaultVal;

  const startStr = parts[0].trim();
  const endStr = parts[1].trim();

  let start = parseTimeToMinutes(startStr);
  let end = parseTimeToMinutes(endStr);

  // If start or end failed to parse, return 0
  if (start === 9999) start = 0;
  if (end === 9999) end = 0;

  // Handle midnight cross-over (e.g., 11:00 PM - 02:00 AM)
  if (end < start && start !== 0 && end !== 0) {
    end += 24 * 60;
  }

  return { start, end };
};

/**
 * Checks if two time range strings overlap.
 */
export const areRangesOverlapping = (range1: string, range2: string): boolean => {
  const r1 = parseTimeRange(range1);
  const r2 = parseTimeRange(range2);

  // If either of them is invalid/empty, they don't overlap
  if (r1.start === r1.end || r2.start === r2.end) return false;

  return r1.start < r2.end && r2.start < r1.end;
};

/**
 * Finds all tasks that overlap with a given range string, excluding a specific task ID (for editing).
 */
export const getOverlappingTasks = (
  rangeStr: string,
  tasks: ScheduleItem[],
  excludeId?: string
): ScheduleItem[] => {
  return tasks.filter((task) => {
    if (excludeId && task.id === excludeId) return false;
    return areRangesOverlapping(rangeStr, task.time);
  });
};

/**
 * Sorts a list of schedule items by their start time.
 */
export const sortScheduleByTime = (tasks: ScheduleItem[]): ScheduleItem[] => {
  return [...tasks].sort((a, b) => {
    const rangeA = parseTimeRange(a.time);
    const rangeB = parseTimeRange(b.time);
    return rangeA.start - rangeB.start;
  });
};

/**
 * Formats a minutes-from-midnight value back into AM/PM format (e.g. 270 -> "04:30 AM")
 */
export const formatMinutesToTime = (minutes: number): string => {
  let m = minutes % (24 * 60);
  const hrs24 = Math.floor(m / 60);
  const mins = m % 60;
  const ampm = hrs24 >= 12 ? "PM" : "AM";
  let hrs12 = hrs24 % 12;
  if (hrs12 === 0) hrs12 = 12;
  return `${String(hrs12).padStart(2, "0")}:${String(mins).padStart(2, "0")} ${ampm}`;
};

/**
 * Calculates the exact duration of overlap between two ranges in minutes.
 */
export const getOverlapDurationMinutes = (range1: string, range2: string): number => {
  const r1 = parseTimeRange(range1);
  const r2 = parseTimeRange(range2);

  const overlapStart = Math.max(r1.start, r2.start);
  const overlapEnd = Math.min(r1.end, r2.end);

  if (overlapStart < overlapEnd) {
    return overlapEnd - overlapStart;
  }
  return 0;
};

/**
 * Calculates the total duration of a task from its time range string and formats it as human readable.
 */
export const getTaskDurationFormatted = (rangeStr: string, language: string = "en"): string => {
  const range = parseTimeRange(rangeStr);
  if (range.start === 0 && range.end === 0) return "";
  
  let diff = range.end - range.start;
  if (diff <= 0) return "";

  const hrs = Math.floor(diff / 60);
  const mins = diff % 60;

  if (language === "bn") {
    const toBengaliNumber = (num: number): string => {
      const bengaliDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
      return String(num)
        .split("")
        .map((digit) => bengaliDigits[parseInt(digit, 10)] || digit)
        .join("");
    };

    if (hrs > 0 && mins > 0) {
      return `${toBengaliNumber(hrs)} ঘণ্টা ${toBengaliNumber(mins)} মিনিট`;
    } else if (hrs > 0) {
      return `${toBengaliNumber(hrs)} ঘণ্টা`;
    } else {
      return `${toBengaliNumber(mins)} মিনিট`;
    }
  }

  if (language === "ja") {
    if (hrs > 0 && mins > 0) {
      return `${hrs}時間${mins}分`;
    } else if (hrs > 0) {
      return `${hrs}時間`;
    } else {
      return `${mins}分`;
    }
  }

  // English default
  if (hrs > 0 && mins > 0) {
    return `${hrs}h ${mins}m`;
  } else if (hrs > 0) {
    return `${hrs}h`;
  } else {
    return `${mins}m`;
  }
};

