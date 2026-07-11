export type ScheduleCategory = "prayer" | "rest" | "thesis" | "nutrition" | "ielts" | "flutter";

export interface ScheduleItem {
  id: string;
  time: string; // Format e.g., "04:30 AM - 05:15 AM"
  title: string;
  category: ScheduleCategory;
  isCompleted: boolean;
  notes?: string;
}

export type Language = "en" | "bn" | "ja";
export type Theme = "slate" | "emerald" | "indigo" | "amber" | "crimson";

export interface Quote {
  id: string;
  category: "hadith" | "productivity" | "discipline";
  text: {
    en: string;
    bn: string;
    ja: string;
  };
  source: {
    en: string;
    bn: string;
    ja: string;
  };
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  imagePreview?: string;
}
