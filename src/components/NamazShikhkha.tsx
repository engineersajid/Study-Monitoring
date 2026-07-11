import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  BookOpen, Sparkles, Heart, Compass, Info, Layers, Activity, Play, Pause, 
  User, Volume2, ArrowRight, ArrowLeft, CheckCircle2, RotateCcw, FileText, ChevronRight
} from "lucide-react";

interface NamazShikhkhaProps {
  language: string;
  themeClasses: any;
}

// Complete Prayer Types Dataset
interface PrayerDetail {
  id: string;
  nameBn: string;
  nameEn: string;
  totalRakats: number;
  rakatDetailsBn: string;
  rakatDetailsEn: string;
  fajilotBn: string;
  fajilotEn: string;
  niyatAr: string;
  niyatBn: string;
  niyatBnMeaning: string;
  niyatEnMeaning: string;
}

const PRAYERS: PrayerDetail[] = [
  {
    id: "fajr",
    nameBn: "ফজর (Fajr)",
    nameEn: "Fajr Prayer",
    totalRakats: 4,
    rakatDetailsBn: "২ রাকাত সুন্নাত (মুয়াক্কাদাহ) + ২ রাকাত ফরজ",
    rakatDetailsEn: "2 Rakat Sunnah (Mu'akkadah) + 2 Rakat Farz",
    fajilotBn: "ফজরের নামাজ আদায়কারী আল্লাহর জিম্মায় চলে যায় এবং এটি কেয়ামতের দিন নুর হিসেবে প্রতিভাত হবে।",
    fajilotEn: "Whoever prays the Fajr prayer is under the protection of Allah, and it will be a light on the Day of Judgment.",
    niyatAr: "نَوَيْتُ أَنْ أُصَلِّيَ لِلَّهِ تَعَالَى رَكْعَتَيْ صَلَاةِ الْفَجْرِ سُنَّةُ رَسُولِ اللَّهِ تَعَالَى مُتَوَجِّهًا إِلَى جِهَةِ الْكَعْبَةِ الشَّرِيفَةِ اللَّهُ أَكْبَرُ",
    niyatBn: "নাওয়াইতু আন উসাল্লিয়া লিল্লাহি তা’আলা রাকাতাই সালাতিল ফাজরি সুন্নাতু রাসুলিল্লাহি তা’আলা মুতাওয়াজ্জিহান ইলা জিহাতিল কা’বাতিশ শারীফাতি আল্লাহু আকবার।",
    niyatBnMeaning: "আমি কাবামুখী হয়ে আল্লাহর সন্তুষ্টির জন্য ফজরের দুই রাকাত সুন্নাত নামাজের নিয়ত করছি, আল্লাহু আকবার।",
    niyatEnMeaning: "I intend to pray 2 Rakats of Fajr Sunnah prayer, facing the Kaaba, for the sake of Allah, Allah is Greatest."
  },
  {
    id: "zuhr",
    nameBn: "যোহর (Zuhr)",
    nameEn: "Zuhr Prayer",
    totalRakats: 12,
    rakatDetailsBn: "৪ রাকাত কাবলাল সুন্নাত + ৪ রাকাত ফরজ + ২ রাকাত বা'দাল সুন্নাত + ২ রাকাত নফল",
    rakatDetailsEn: "4 Rakat Kablal Sunnah + 4 Rakat Farz + 2 Rakat Ba'dal Sunnah + 2 Rakat Nafl",
    fajilotBn: "যোহরের সময় জান্নাতের দরজা উন্মুক্ত করা হয়। এই নামাজ অন্তরের কালিমা দূর করতে সাহায্য করে।",
    fajilotEn: "During Zuhr, the gates of heaven are opened. It helps remove spiritual rust from the heart.",
    niyatAr: "نَوَيْتُ أَنْ أُصَلِّيَ لِلَّهِ تَعَالَى أَرْبَعَ رَكَعَاتِ صَلَاةِ الظُّهْرِ فَرْضُ اللَّهِ تَعَالَى مُتَوَجِّهًا إِلَى جِهَةِ الْكَعْبَةِ الشَّرِيفَةِ اللَّهُ أَكْبَرُ",
    niyatBn: "নাওয়াইতু আন উসাল্লিয়া লিল্লাহি তা’আলা আরবা’আ রাকাতাই সালাতিজ্জুহরি ফারদুল্লাহি তা’আলা মুতাওয়াজ্জিহান ইলা জিহাতিল কা’বাতিশ শারীফাতি আল্লাহু আকবার।",
    niyatBnMeaning: "আমি কাবামুখী হয়ে আল্লাহর সন্তুষ্টির জন্য যোহরের চার রাকাত ফরজ নামাজের নিয়ত করছি, আল্লাহু আকবার।",
    niyatEnMeaning: "I intend to pray 4 Rakats of Zuhr Farz prayer, facing the Kaaba, for the sake of Allah, Allah is Greatest."
  },
  {
    id: "asr",
    nameBn: "আসর (Asr)",
    nameEn: "Asr Prayer",
    totalRakats: 8,
    rakatDetailsBn: "৪ রাকাত সুন্নত (অ-মুয়াক্কাদাহ) + ৪ রাকাত ফরজ",
    rakatDetailsEn: "4 Rakat Sunnah (Ghair-Mu'akkadah) + 4 Rakat Farz",
    fajilotBn: "আসরের নামাজ ইচ্ছাকৃতভাবে ছেড়ে দিলে আমলনামা ধ্বংস হয়ে যায়। এটি অত্যন্ত ফজিলতপূর্ণ মধ্যবর্তী নামাজ।",
    fajilotEn: "Whoever misses the Asr prayer intentionally, his good deeds are lost. It is highly valued as the 'Middle Prayer'.",
    niyatAr: "نَوَيْتُ أَنْ أُصَلِّيَ لِلَّهِ تَعَالَى أَرْبَعَ رَكَعَاتِ صَلَاةِ الْعَصْرِ فَرْضُ اللَّهِ تَعَالَى مُتَوَجِّهًا إِلَى جِهَةِ الْكَعْبَةِ الشَّرِيفَةِ اللَّهُ أَكْبَرُ",
    niyatBn: "নাওয়াইতু আন উসাল্লিয়া লিল্লাহি তা’আলা আরবা’আ রাকাতাই সালাতিল আসরি ফারদুল্লাহি তা’আলা মুতাওয়াজ্জিহান ইলা জিহাতিল কা’বাতিশ শারীফাতি আল্লাহু আকবার।",
    niyatBnMeaning: "আমি কাবামুখী হয়ে আল্লাহর সন্তুষ্টির জন্য আসরের চার রাকাত ফরজ নামাজের নিয়ত করছি, আল্লাহু আকবার।",
    niyatEnMeaning: "I intend to pray 4 Rakats of Asr Farz prayer, facing the Kaaba, for the sake of Allah, Allah is Greatest."
  },
  {
    id: "maghrib",
    nameBn: "মাগরিব (Maghrib)",
    nameEn: "Maghrib Prayer",
    totalRakats: 7,
    rakatDetailsBn: "৩ রাকাত ফরজ + ২ রাকাত সুন্নাত + ২ রাকাত নফল",
    rakatDetailsEn: "3 Rakat Farz + 2 Rakat Sunnah + 2 Rakat Nafl",
    fajilotBn: "সূর্যাস্তের পরপরই দ্রুত মাগরিব আদায়ের কঠোর তাগিদ রয়েছে। এটি দিনের সমাপ্তি ও রাতের শুরুর ইবাদত।",
    fajilotEn: "Praying Maghrib promptly after sunset is highly urged. It marks the transition from day to night.",
    niyatAr: "نَوَيْتُ أَنْ أُصَلِّيَ لِلَّهِ تَعَالَى ثَلَاثَ رَكَعَاتِ صَلَاةِ الْمَغْرِبِ فَرْضُ اللَّهِ تَعَالَى مُتَوَجِّهًا إِلَى جِهَةِ الْكَعْبَةِ الشَّرِيفَةِ اللَّهُ أَكْبَرُ",
    niyatBn: "নাওয়াইতু আন উসাল্লিয়া লিল্লাহি তা’আলা ছালাছা রাকাতাই সালাতিল মাগরিব ফারদুল্লাহি তা’আলা মুতাওয়াজ্জিহান ইলা জিহাতিল কা’বাতিশ শারীফাতি আল্লাহু আকবার।",
    niyatBnMeaning: "আমি কাবামুখী হয়ে আল্লাহর সন্তুষ্টির জন্য মাগরিবের তিন রাকাত ফরজ নামাজের নিয়ত করছি, আল্লাহু আকবার।",
    niyatEnMeaning: "I intend to pray 3 Rakats of Maghrib Farz prayer, facing the Kaaba, for the sake of Allah, Allah is Greatest."
  },
  {
    id: "isha",
    nameBn: "এশা ও বেতের (Isha & Witr)",
    nameEn: "Isha & Witr",
    totalRakats: 17,
    rakatDetailsBn: "৪ রাকাত সুন্নত + ৪ রাকাত ফরজ + ২ রাকাত সুন্নত + ২ রাকাত নফল + ৩ রাকাত বেতের (ওয়াজিব)",
    rakatDetailsEn: "4 Rakat Sunnah + 4 Rakat Farz + 2 Rakat Sunnah + 2 Rakat Nafl + 3 Rakat Witr (Wajib)",
    fajilotBn: "জামাতের সাথে এশার নামাজ আদায় করা অর্ধেক রাত নফল নামাজ পড়ার সমান সওয়াব এনে দেয়।",
    fajilotEn: "Praying Isha in congregation brings the reward of spending half the night in optional prayers.",
    niyatAr: "نَوَيْتُ أَنْ أُصَلِّيَ لِلَّهِ تَعَالَى أَرْبَعَ رَكَعَاتِ صَلَاةِ الْعِشَاءِ فَرْضُ اللَّهِ تَعَالَى مُتَوَجِّهًا إِلَى جِهَةِ الْكَعْبَةِ الشَّرِيفَةِ اللَّهُ أَكْبَرُ",
    niyatBn: "নাওয়াইতু আন উসাল্লিয়া লিল্লাহি তা’আলা আরবা’আ রাকাতাই সালাতিল এশায়ি ফারদুল্লাহি তা’আলা মুতাওয়াজ্জিহান ইলা জিহাতিল কা’বাতিশ শারীফাতি আল্লাহু আকবার।",
    niyatBnMeaning: "আমি কাবামুখী হয়ে আল্লাহর সন্তুষ্টির জন্য এশার চার রাকাত ফরজ নামাজের নিয়ত করছি, আল্লাহু আকবার।",
    niyatEnMeaning: "I intend to pray 4 Rakats of Isha Farz prayer, facing the Kaaba, for the sake of Allah, Allah is Greatest."
  },
  {
    id: "jummah",
    nameBn: "জুম’আ (Jummah - Friday)",
    nameEn: "Jummah Prayer",
    totalRakats: 12,
    rakatDetailsBn: "৪ রাকাত কাবলাল জুম’আ + ২ রাকাত ফরজ (খুতবা সহ) + ৪ রাকাত বা'দাল জুম’আ + ২ রাকাত সুন্নত",
    rakatDetailsEn: "4 Rakat Kablal Jummah + 2 Rakat Farz (with Khutbah) + 4 Rakat Ba'dal Jummah + 2 Rakat Sunnah",
    fajilotBn: "জুমআর দিন গরিবের হজের দিন। গোসল করে জুমআ পড়তে গেলে প্রতিটি কদমে এক বছরের রোজা ও নফল নামাজের সওয়াব মিলে।",
    fajilotEn: "Friday is the best day of the week. Taking a bath and walking to Jummah earns the reward of a year of fasting per step.",
    niyatAr: "نَوَيْتُ أَنْ أُصَلِّيَ لِلَّهِ تَعَالَى رَكْعَتَيْ صَلَاةِ الْجُمُعَةِ فَرْضُ اللَّهِ تَعَالَى مُتَوَجِّهًا إِلَى جِهَةِ الْكَعْبَةِ الشَّرِيفَةِ اللَّهُ أَكْبَرُ",
    niyatBn: "নাওয়াইতু আন উসাল্লিয়া লিল্লাহি তা’আলা রাকাতাই সালাতিল জুমুআতি ফারদুল্লাহি তা’আলা মুতাওয়াজ্জিহান ইলা জিহাতিল কা’বাতিশ শারীফাতি আল্লাহু আকবার।",
    niyatBnMeaning: "আমি কাবামুখী হয়ে ইমামের পিছনে আল্লাহর সন্তুষ্টির জন্য জুম’আর দুই রাকাত ফরজ নামাজের নিয়ত করছি, আল্লাহু আকবার।",
    niyatEnMeaning: "I intend to pray 2 Rakats of Jummah Farz prayer behind the Imam, facing the Kaaba, for Allah, Allah is Greatest."
  },
  {
    id: "witr",
    nameBn: "বিতর ওয়াজিব (Witr Salat)",
    nameEn: "Witr Prayer (Wajib)",
    totalRakats: 3,
    rakatDetailsBn: "৩ রাকাত (শেষ রাকাতে সূরা ফাতিহার পর অন্য সূরা মিলিয়ে কান পর্যন্ত হাত উঠিয়ে তাকবীর বলে দোয়ায়ে কুনুত পড়া ওয়াজিব)",
    rakatDetailsEn: "3 Rakat (In the final Rakat, reciting a Sura after Fatihah, raising hands to ears, saying Allahu Akbar, then reciting Dua Qunut is Wajib)",
    fajilotBn: "বিতর অর্থ বিজোড়। আল্লাহ নিজে বিজোড় এবং বিজোড় ইবাদত ভালোবাসেন। বিতর আদায় করা হানাফী মাযহাবে ওয়াজিব বা অত্যন্ত জরুরি।",
    fajilotEn: "Witr means odd number. Allah is Single and loves odd numbers. In Hanafi school, Witr is Wajib (obligatory).",
    niyatAr: "نَوَيْتُ أَنْ أُصَلِّيَ لِلَّهِ تَعَالَى ثَلَاثَ رَكَعَاتِ صَلَاةِ الْوِتْرِ وَاجِبُ اللَّهِ تَعَالَى مُتَوَجِّهًا إِلَى جِهَةِ الْكَعْبَةِ الشَّرِيفَةِ اللَّهُ أَكْبَرُ",
    niyatBn: "নাওয়াইতু আন উসাল্লিয়া লিল্লাহি তা’আলা ছালাছা রাকাতাই ছালাতিল বিতরি ওয়াজিবুল্লাহি তা’আলা মুতাওয়াজ্জিহান ইলা জিহাতিল কা’বাতিশ শারীফাতি আল্লাহু আকবার।",
    niyatBnMeaning: "আমি কাবামুখী হয়ে আল্লাহর সন্তুষ্টির জন্য তিন রাকাত বিতর ওয়াজিব নামাজের নিয়ত করছি, আল্লাহু আকবার।",
    niyatEnMeaning: "I intend to pray 3 Rakats of Witr Wajib prayer, facing the Kaaba, for the sake of Allah, Allah is Greatest."
  },
  {
    id: "eid",
    nameBn: "ঈদের নামাজ (Eid Prayer)",
    nameEn: "Eid Prayers",
    totalRakats: 2,
    rakatDetailsBn: "২ রাকাত ওয়াজিব অতিরিক্ত ৬ তাকবীরসহ (হানাফী নিয়ম অনুযায়ী ১ম রাকাতে সানার পর ৩ তাকবীর এবং ২য় রাকাতে রুকুর পূর্বে ৩ তাকবীর)",
    rakatDetailsEn: "2 Rakat Wajib with 6 extra Takbeers (3 in the 1st Rakat after Sana, and 3 in the 2nd Rakat before Ruku)",
    fajilotBn: "ঈদের দিন ক্ষমা ও আনন্দের দিন। ঈদের নামাজ আল্লাহর নিয়ামতের প্রতি মহা কৃতজ্ঞতা প্রকাশের বড় সুযোগ।",
    fajilotEn: "Eid is a day of gratitude, mercy and celebration. It marks the successful completion of worship cycles.",
    niyatAr: "نَوَيْتُ أَنْ أُصَلِّيَ لِلَّهِ تَعَالَى رَكْعَتَيْ صَلَاةِ عِيدِ الْفِطْرِ مَعَ سِتَّةِ تَكْبِيرَاتٍ وَاجِبُ اللَّهِ تَعَالَى مُتَوَجِّهًا إِلَى جِهَةِ الْكَعْبَةِ الشَّرِيفَةِ اللَّهُ أَكْبَرُ",
    niyatBn: "নাওয়াইতু আন উসাল্লিয়া লিল্লাহি তা’আলা রাকাতাই ছালাতিল ঈদুল ফিতরি (বা আদ্বহা) মা’আ ছিত্তাতি তাকবীরাতি ওয়াজিবুল্লাহি তা’আলা মুতাওয়াজ্জিহান ইলা জিহাতিল কা’বাতিশ শারীফাতি আল্লাহু আকবার।",
    niyatBnMeaning: "আমি অতিরিক্ত ৬ তাকবীর সহ কাবামুখী হয়ে ঈদের দুই রাকাত ওয়াজিব নামাজ ইমামের পিছনে আদায়ের নিয়ত করছি, আল্লাহু আকবার।",
    niyatEnMeaning: "I intend to pray 2 Rakats of Eid Wajib prayer with 6 extra Takbeers behind the Imam, facing the Kaaba, Allah is Greatest."
  },
  {
    id: "janaza",
    nameBn: "জানাযা নামাজ (Janaza - Funeral)",
    nameEn: "Janaza Prayer",
    totalRakats: 0,
    rakatDetailsBn: "ফরজে কেফায়া, ৪ তাকবীর সহকারে সম্পূর্ণ দাঁড়িয়ে আদায় করতে হয়। রুকু ও সেজদা নেই।",
    rakatDetailsEn: "Farz-e-Kifayah, performed fully standing with 4 Takbeers. No bowing (Ruku) or prostration (Sajdah).",
    fajilotBn: "কারও জানাজার নামাজে অংশ নিলে এক কিরাত সওয়াব পাওয়া যায় এবং দাফন সম্পন্ন হওয়া পর্যন্ত থাকলে দ্বিগুণ (দুই কিরাত) সওয়াব মিলে।",
    fajilotEn: "Participating in a Janaza prayer earns huge rewards. One 'Qirat' of reward is granted for praying, another for burial.",
    niyatAr: "نَوَيْتُ أَنْ أُؤَدِّيَ لِلَّهِ تَعَالَى فَرْضَ الْكِفَايَةِ صَلَاةَ الْجَنَازَةِ بِأَرْبَعِ تَكْبِيرَاتٍ ثَنَاءً لِلَّهِ تَعَالَى وَصَلَاةً عَلَى النَّبِيِّ وَدُعَاءً لِهَذَا الْمَيِّتِ مُتَوَجِّهًا إِلَى جِهَةِ الْكَعْبَةِ اللَّهُ أَكْبَرُ",
    niyatBn: "নাওয়াইতু আন উয়াদ্দিয়া লিল্লাহি তা’আলা ফারদ্বাল কিফায়াতি ছালাতিল জানাজাতি বি-আরবা’ই তাকবীরাতিন ছানাআন লিল্লাহি তা’আলা ওয়া ছালাতান আলান্নাবিয়্যি ওয়া দুআ’আন লি-হাযাল মাইয়্যিতি মুতাওয়াজ্জিহান ইলা জিহাতিল কা’বাতিশ শারীফাতি আল্লাহু আকবার।",
    niyatBnMeaning: "আমি ৪ তাকবীরের সাথে আল্লাহর প্রশংসা, রাসূলের উপর দরূদ ও মৃতের ক্ষমার জন্য জানাজার ফরজে কেফায়া নামাজ ইমামের পিছনে কাবামুখী হয়ে আদায় করছি, আল্লাহু আকবার।",
    niyatEnMeaning: "I intend to pray the Janaza Farz-e-Kifayah with 4 Takbeers, praising Allah, sending blessings to the Prophet, and supplicating for the deceased, behind the Imam."
  },
  {
    id: "tarabi",
    nameBn: "তারাবীহ নামাজ (Tarabi Salat)",
    nameEn: "Tarabi Prayer",
    totalRakats: 20,
    rakatDetailsBn: "রমজান মাসে এশার ফরজের পর ২ রাকাত করে ১০ সালামে মোট ২০ রাকাত সুন্নাতে মুয়াক্কাদাহ আদায় করা নিয়ম। প্রতি ৪ রাকাত পর মোনাজাত পড়া হয়।",
    rakatDetailsEn: "20 Rakats Sunnah Mu'akkadah in units of 2 Rakats with 10 Salams, performed during Ramadan after Isha. Duas are read every 4 Rakats.",
    fajilotBn: "যে ব্যক্তি রমজান মাসে ঈমান ও সওয়াবের আশায় তারাবির নামাজ আদায় করে, তার পূর্ববর্তী সমস্ত গুনাহ ক্ষমা করে দেওয়া হয়।",
    fajilotEn: "Whoever prays Tarabi during Ramadan with sincere faith and seeking reward, all his previous sins will be forgiven.",
    niyatAr: "نَوَيْتُ أَنْ أُصَلِّيَ لِلَّهِ تَعَالَى رَكْعَتَيْ صَلَاةِ التَّرَاوِيحِ سُنَّةُ رَسُولِ اللَّهِ تَعَالَى مُتَوَجِّهًا إِلَى جِهَةِ الْكَعْبَةِ الشَّرِيفَةِ اللَّهُ أَكْبَرُ",
    niyatBn: "নাওয়াইতু আন উসাল্লিয়া লিল্লাহি তা’আলা রাকাতাই সালাতিত তারাবিহি সুন্নাতু রাসুলিল্লাহি তা’আলা মুতাওয়াজ্জিহান ইলা জিহাতিল কা’বাতিশ শারীফাতি আল্লাহু আকবার।",
    niyatBnMeaning: "আমি কাবামুখী হয়ে আল্লাহর সন্তুষ্টির জন্য তারাবির দুই রাকাত সুন্নাত নামাজের নিয়ত করছি, আল্লাহু আকবার।",
    niyatEnMeaning: "I intend to pray 2 Rakats of Tarabi Sunnah prayer, facing the Kaaba, for Allah, Allah is Greatest."
  }
];

// Complete Prayer Steps Dataset (Taught with interactive steps & SVGs)
interface PrayerStep {
  stepNumber: number;
  titleBn: string;
  titleEn: string;
  descriptionBn: string;
  descriptionEn: string;
  recitationAr: string;
  recitationBn: string;
  meaningBn: string;
  meaningEn: string;
  svgType: "standing" | "ruku" | "sajdah" | "sitting" | "salamRight" | "salamLeft";
}

const STEPS: PrayerStep[] = [
  {
    stepNumber: 1,
    titleBn: "তাকবীরে তাহরীমা (Takbeer-e-Tahreema)",
    titleEn: "1. The Opening Takbeer",
    descriptionBn: "সোজা হয়ে দাঁড়িয়ে কেবলার দিকে মুখ করে দুই হাত কান পর্যন্ত ওঠান (মহিলারা বুক পর্যন্ত) এবং মনে মনে নিয়ত করে 'আল্লাহু আকবার' বলে হাত নাভির নিচে বাঁধুন (মহিলারা বুকের উপর)।",
    descriptionEn: "Stand upright facing the Qiblah. Raise your hands to your earlobes (women to shoulders). Make your intention and say 'Allahu Akbar' (Allah is Greatest) then fold your hands below your navel (women on chests).",
    recitationAr: "اللهُ أَكْبَر",
    recitationBn: "আল্লাহু আকবার",
    meaningBn: "আল্লাহ সর্বশ্রেষ্ঠ।",
    meaningEn: "Allah is the Greatest.",
    svgType: "standing"
  },
  {
    stepNumber: 2,
    titleBn: "সানা পাঠ (Sana - Praising Allah)",
    titleEn: "2. Sana (Opening Praise)",
    descriptionBn: "হাত বাঁধার পর প্রথম রাকাতে অত্যন্ত মনোযোগের সাথে নিম্নোক্ত সানা পাঠ করতে হয়। এটি পড়া সুন্নাত।",
    descriptionEn: "After tying your hands, immediately recite Sana in the first Rakat. It is Sunnah to praise Allah in the beginning.",
    recitationAr: "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَى جَدُّكَ وَلَا إِلَهَ غَيْرُكَ",
    recitationBn: "সুবহানাকা আল্লাহুম্মা ওয়া বিহামদিকা, ওয়া তাবারাকাসমুকা ওয়া তা’আলা জাদ্দুকা, ওয়া লা ইলাহা গাইরুকা।",
    meaningBn: "হে আল্লাহ! আমি আপনার পবিত্রতা ঘোষণা করছি প্রশংসার সাথে। আপনার নাম বরকতময়, আপনার মহত্ত্ব সর্বোচ্চ এবং আপনি ব্যতীত অন্য কোনো উপাস্য নেই।",
    meaningEn: "Glory be to You, O Allah, and all praise is Yours. Blessed is Your name, exalted is Your majesty, and there is no deity worthy of worship besides You.",
    svgType: "standing"
  },
  {
    stepNumber: 3,
    titleBn: "সূরা ফাতিহা ও কিরাত (Surah Fatihah & Recitation)",
    titleEn: "3. Recitation of Quran",
    descriptionBn: "আউযুবিল্লাহ এবং বিসমিল্লাহ পড়ার পর সূরা ফাতিহা সম্পূর্ণ পাঠ করুন। আমিন বলার পর অন্য একটি সূরা (যেমন সূরা ইখলাস বা অন্য কোনো সূরা) যুক্ত করে পাঠ করুন।",
    descriptionEn: "Recite Surah Al-Fatihah, say 'Ameen' quietly, then recite another Surah or verses of the Quran (e.g. Surah Al-Ikhlas) while standing straight.",
    recitationAr: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ... قُلْ هُوَ اللَّهُ أَحَدٌ ...",
    recitationBn: "সূরা ফাতিহা এবং কুরআনের যে কোনো সহজ সূরা যেমন: 'কুল হুয়াল্লাহু আহাদ' (সূরা ইখলাস)।",
    meaningBn: "আল্লাহর প্রশংসা ও একত্ববাদের সূরা সমূহ মনোযোগ দিয়ে পাঠ ও অনুধাবন করা।",
    meaningEn: "Reciting praises and declarations of Allah's oneness with absolute focus.",
    svgType: "standing"
  },
  {
    stepNumber: 4,
    titleBn: "রুকু - নত হওয়া (Ruku - Bowing down)",
    titleEn: "4. Ruku (Bowing)",
    descriptionBn: "'আল্লাহু আকবার' বলে রুকুতে যান। দুই হাত দিয়ে দুই হাঁটু চেপে ধরুন এবং পিঠ ও মাথা একদম মাটির সমান্তরাল সোজা রাখুন। অন্তত তিনবার তাসবীহ পাঠ করুন।",
    descriptionEn: "Say 'Allahu Akbar' and bend down into Ruku. Hold your knees with your hands, spreading your fingers. Keep your back and head flat horizontally. Recite the praise at least 3 times.",
    recitationAr: "سُبْحَانَ رَبِّيَ الْعَظِيم",
    recitationBn: "সুবহানা রাব্বিয়াল আযীম (৩ বা ৫ বার)",
    meaningBn: "আমার মহান প্রতিপালকের পবিত্রতা ঘোষণা করছি।",
    meaningEn: "Glory is to my Lord, the Magnificent.",
    svgType: "ruku"
  },
  {
    stepNumber: 5,
    titleBn: "কওমা - সোজা দাঁড়ানো (Qawmah - Standing Straight)",
    titleEn: "5. Qawmah (Rising from Bowing)",
    descriptionBn: "রুকু থেকে সোজা হয়ে দাঁড়ানোর সময় তাসমিহ বলুন এবং সোজা হয়ে দাঁড়িয়ে তাহমিদ বলুন। হাত না বেঁধে সোজা ঝুলাতে হবে।",
    descriptionEn: "Rise up straight from Ruku, reciting Tasmih, and when fully standing say Tahmid. Keep your hands relaxed at your sides.",
    recitationAr: "سَمِعَ اللهُ لِمَنْ حَمِدَهُ. رَبَّنَا لَكَ الْحَمْد",
    recitationBn: "সামিআল্লাহু লিমান হামিদাহ (উঠার সময়) • রাব্বানা লাকাল হামদ (দাঁড়িয়ে)।",
    meaningBn: "আল্লাহ শোনেন সেই ব্যক্তির কথা যে তাঁর প্রশংসা করে। হে আমাদের প্রতিপালক! সকল প্রশংসা একমাত্র আপনারই।",
    meaningEn: "Allah hears whoever praises Him. Our Lord, praise be to You.",
    svgType: "standing"
  },
  {
    stepNumber: 6,
    titleBn: "সেজদা - অবনত হওয়া (Sajdah - Prostration)",
    titleEn: "6. Sajdah (Prostration)",
    descriptionBn: "'আল্লাহু আকবার' বলে সেজদায় যান। প্রথমে হাঁটু, তারপর হাত, তারপর নাক ও কপাল মাটিতে রাখুন। দুই হাতের বৃদ্ধাঙ্গুলি কানের বরাবর থাকবে। কনুই মাটি থেকে ও পাজর থেকে ফাঁকা থাকবে (মহিলারা গুটিয়ে সেজদা করবেন)। ৩ বার বলুন।",
    descriptionEn: "Say 'Allahu Akbar' and prostrate. Place your knees first, then palms, nose, and forehead on the ground. Your fingers should point towards Qiblah. Recite the glorification at least 3 times.",
    recitationAr: "سُبْحَانَ رَبِّيَ الْأَعْلَى",
    recitationBn: "সুবহানা রাব্বিয়াল আলা (৩ বা ৫ বার)",
    meaningBn: "আমার পরম উচ্চ প্রতিপালকের পবিত্রতা ঘোষণা করছি।",
    meaningEn: "Glory is to my Lord, the Most High.",
    svgType: "sajdah"
  },
  {
    stepNumber: 7,
    titleBn: "জলসা - মাঝখানে বসা (Jalsah - Seated sitting)",
    titleEn: "7. Jalsah (Sitting between Prostrations)",
    descriptionBn: "'আল্লাহু আকবার' বলে প্রথম সেজদা থেকে উঠে বাম পা বিছিয়ে তার উপর বসুন এবং ডান পা খাড়া রাখুন। দুই হাত উরুর উপর রাখুন। এরপর দোআ পড়ে ২য় সেজদায় যান।",
    descriptionEn: "Say 'Allahu Akbar' and rise to a sitting position. Sit on your left foot with your right foot upright, toes folded towards Qiblah. Say a short prayer of forgiveness before going to the second prostration.",
    recitationAr: "اللَّهُمَّ اغْفِرْ لِي وَارْحَمْنِي وَاهْدِنِي وَعَافِنِي وَارْزُقْنِي",
    recitationBn: "আল্লাহুম্মাগফিরলী ওয়ারহামনী ওয়াহদিনী ওয়া আফিনী ওয়ারযুকনী।",
    meaningBn: "হে আল্লাহ! আমাকে ক্ষমা করুন, আমার প্রতি দয়া করুন, আমাকে হেদায়েত দিন, আমাকে নিরাপত্তা দিন এবং আমাকে জীবিকা দান করুন।",
    meaningEn: "O Allah! Forgive me, have mercy on me, guide me, grant me health, and provide for me.",
    svgType: "sitting"
  },
  {
    stepNumber: 8,
    titleBn: "শেষ বৈঠক - আত্তাহিয়াতু ও দোয়া (Qa'dah - Final Sitting)",
    titleEn: "8. Qa'dah (Final Sitting)",
    descriptionBn: "২ রাকাত বা ৪ রাকাত শেষে শেষ বৈঠকে বসে পর্যায়ক্রমে 'আত্তাহিয়াতু' (তাশাহহুদ), 'দরূদ শরীফ' এবং 'দোয়ায়ে মাসুরা' পাঠ করুন। তাশাহহুদে 'আশহাদু আল্লা' বলার সময় শাহাদাত আঙুল দিয়ে ইশারা করুন।",
    descriptionEn: "Sit down after completing the last unit. Recite Tashahhud (Attahiyat), Durood-e-Ibrahim, and Dua Masura sequentially. Raise your index finger when declaring absolute oneness.",
    recitationAr: "التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ ... اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ ... اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ...",
    recitationBn: "আত্তাহিয়্যাতু লিল্লাহি... • আল্লাহুম্মা সাল্লি আলা... • আল্লাহুম্মা ইন্নি জালামতু...",
    meaningBn: "মৌখিক, শারীরিক ও আর্থিক সর্বপ্রকার শ্রদ্ধা আল্লাহর জন্য। দরূদের মাধ্যমে নবীর উপর রহমত কামনা ও দোয়ার মাধ্যমে গুনাহ খমার আকুতি করা।",
    meaningEn: "All compliments, prayers, and pure words are due to Allah. Request blessings on the Prophet and pray for your forgiveness.",
    svgType: "sitting"
  },
  {
    stepNumber: 9,
    titleBn: "সালাম - নামাজ সমাপ্তি (Salam - The Ending)",
    titleEn: "9. Salam (The Ending)",
    descriptionBn: "প্রথমে ডান দিকে মুখ ঘুরিয়ে সালাম বলুন, এরপর বাম দিকে মুখ ঘুরিয়ে সালাম বলুন। সালাম ফেরানোর সময় কাঁধের উপর নজর রাখবেন যেন দুই দিকের ফেরেশতাদের উদ্দেশ্যেও সালাম হয়।",
    descriptionEn: "Turn your head to the right and say 'Assalamu Alaikum wa Rahmatullah'. Then turn your head to the left and repeat the same. Keep your eyes on your shoulders.",
    recitationAr: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ الله",
    recitationBn: "আসসালামু আলাইকুম ওয়া রাহমাতুল্লাহ (প্রথমে ডানে, পরে বামে)",
    meaningBn: "আপনাদের উপর শান্তি ও আল্লাহর রহমত বর্ষিত হোক।",
    meaningEn: "Peace and blessings of Allah be upon you.",
    svgType: "salamRight"
  }
];

// Interactive Prayer Dua & Surah Hub
interface NamazDua {
  id: string;
  nameBn: string;
  nameEn: string;
  arabic: string;
  pronounceBn: string;
  meaningBn: string;
  meaningEn: string;
}

const NAMAZ_DUAS: NamazDua[] = [
  {
    id: "sana",
    nameBn: "সানা (Sana)",
    nameEn: "Sana",
    arabic: "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَى جَدُّكَ وَلَا إِلَهَ غَيْرُكَ",
    pronounceBn: "সুবহানাকা আল্লাহুম্মা ওয়া বিহামদিকা, ওয়া তাবারাকাসমুকা ওয়া তা’আলা জাদ্দুকা, ওয়া লা ইলাহা গাইরুকা।",
    meaningBn: "হে আল্লাহ! আমি আপনার পবিত্রতা ঘোষণা করছি প্রশংসার সাথে। আপনার নাম বরকতময়, আপনার মহত্ত্ব সর্বোচ্চ এবং আপনি ব্যতীত অন্য কোনো উপাস্য নেই।",
    meaningEn: "Glory be to You, O Allah, and all praise is Yours. Blessed is Your name, exalted is Your majesty, and there is no deity worthy of worship besides You."
  },
  {
    id: "tashahhud",
    nameBn: "তাশাহহুদ / আত্তাহিয়াতু (Tashahhud)",
    nameEn: "Tashahhud",
    arabic: "التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
    pronounceBn: "আত্তাহিয়্যাতু লিল্লাহি ওয়াস-সালাওয়াতু ওয়াত-ত্বয়্যিবাতু, আসসালামু আলাইকা আইয়্যুহান-নাবিয়্যু ওয়া রাহমাতুল্লাহি ওয়া বারাকাতুহু, আসসালামু আলাইনা ওয়া আলা ইবাদিল্লাহিস-সালিহীন। আশহাদু আল্লা ইলাহা ইল্লাল্লাহু ওয়া আশহাদু আন্না মুহাম্মাদান আবদুহু ওয়া রাসূলুহু।",
    meaningBn: "যাবাতীয় মৌখিক, শারীরিক ও আর্থিক ইবাদত আল্লাহর জন্য। হে নবী! আপনার উপর আল্লাহর শান্তি, রহমত ও বরকত বর্ষিত হোক। আমাদের উপর এবং আল্লাহর নেক বান্দাদের উপর শান্তি বর্ষিত হোক। আমি সাক্ষ্য দিচ্ছি যে, আল্লাহ ছাড়া কোনো উপাস্য নেই এবং আমি সাক্ষ্য দিচ্ছি যে, মুহাম্মদ আল্লাহর বান্দা ও রাসুল।",
    meaningEn: "All compliments, prayers, and pure words are due to Allah. Peace be upon you, O Prophet, and the mercy of Allah and His blessings. Peace be upon us and upon the righteous servants of Allah. I bear witness that there is no deity worthy of worship except Allah, and I bear witness that Muhammad is His servant and Messenger."
  },
  {
    id: "durood",
    nameBn: "দরূদ শরীফ (Durood Ibrahim)",
    nameEn: "Durood Ibrahim",
    arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ. اللَّهُمَّ بَارِك_ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
    pronounceBn: "আল্লাহুম্মা সাল্লি আলা মুহাম্মাদিওঁ ওয়া আলা আলি মুহাম্মাদিন, কামা সাল্লাইতা আলা ইব্রাহিমা ওয়া আলা আলি ইব্রাহিমা ইন্নাকা হামিদুম মাজিদ। আল্লাহুম্মা বারিক আলা মুহাম্মাদিওঁ ওয়া আলা আলি মুহাম্মাদিন, কামা বারাকতা আলা ইব্রাহিমা ওয়া আলা আলি ইব্রাহিমা ইন্নাকা হামিদুম মাজিদ।",
    meaningBn: "হে আল্লাহ! মুহাম্মদ ও তাঁর পরিবারের উপর রহমত বর্ষণ করুন, যেমন আপনি ইব্রাহিম ও তাঁর পরিবারের উপর রহমত বর্ষণ করেছিলেন। নিশ্চয়ই আপনি অতি প্রশংসিত, অত্যন্ত সম্মানিত। হে আল্লাহ! মুহাম্মদ ও তাঁর পরিবারের উপর বরকত দান করুন, যেমন আপনি ইব্রাহিম ও তাঁর পরিবারের উপর বরকত দান করেছিলেন। নিশ্চয়ই আপনি অতি প্রশংসিত, অত্যন্ত সম্মানিত।",
    meaningEn: "O Allah, send prayers upon Muhammad and upon the family of Muhammad, as You sent prayers upon Ibrahim and upon the family of Ibrahim; indeed, You are Praiseworthy and Honorable. O Allah, send blessings upon Muhammad and upon the family of Muhammad, as You sent blessings upon Ibrahim and upon the family of Ibrahim; indeed, You are Praiseworthy and Honorable."
  },
  {
    id: "masura",
    nameBn: "দোয়ায়ে মাসূরা (Dua Masura)",
    nameEn: "Dua Masura",
    arabic: "اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ وَارْحَمْنِي إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ",
    pronounceBn: "আল্লাহুম্মা ইন্নি জালামতু নাফসি জুলমান কাছিরাওঁ ওয়া লা ইয়াগফিরুজ জুনুবা ইল্লা আনতা, ফাগফিরলি মাগফিরাতাম মিন ইনদিকা ওয়ারহামনি, ইন্নাকা আনতাল গাফুরুর রাহিম।",
    meaningBn: "হে আল্লাহ! আমি নিজের প্রতি অনেক জুলুম করেছি। আপনি ব্যতীত আর কেউ গুনাহ ক্ষমা করতে পারে না। অতএব, আপনার পক্ষ থেকে আমাকে ক্ষমা করুন এবং আমার প্রতি দয়া করুন। নিশ্চয়ই আপনি ক্ষমাশীল, পরম দয়ালু।",
    meaningEn: "O Allah, indeed I have wronged myself with great injustice, and none can forgive sins except You. So forgive me with forgiveness from You, and have mercy upon me; indeed, You are the Forgiving, the Merciful."
  },
  {
    id: "qunut",
    nameBn: "দোয়ায়ে কুনুত (Dua Qunut)",
    nameEn: "Dua Qunut (for Witr)",
    arabic: "اللَّهُمَّ إِنَّا نَسْتَعِينُكَ وَنَسْتَغْفِرُكَ وَنُؤْمِنُ بِكَ وَنَتَوَكَّلُ عَلَيْكَ وَنُثْنِي عَلَيْكَ الْخَيْرَ وَنَشْكُرُكَ وَلَا نَكْفُرُكَ وَنَخْلَعُ وَنَتْرُكُ مَنْ يَفْجُرُكَ. اللَّهُمَّ إِيَّاكَ نَعْبُدُ وَلَكَ نُصَلِّي وَنَسْجُدُ وَإِلَيْكَ نَسْعَى وَنَحْفِدُ وَنَرْجُو رَحْمَتَكَ وَنَخْشَى عَذَابَكَ إِنَّ عَذَابَكَ بِالْكُفَّارِ مُلْحِقٌ",
    pronounceBn: "আল্লাহুম্মা ইন্না নাসতায়িনুকা ওয়া নাসতাগফিরুকা ওয়া নু’মিনু বিকা ওয়া নাতাওয়াককালু আলাইকা ওয়া নুছনি আলাইকাল খাইরা ওয়া নাশকুরুকা ওয়া লা নাকফুরুকা ওয়া নাখলাউ ওয়া নাতরুকু মাই ইয়াফজুরুকা। আল্লাহুম্মা ইয়্যাকা না’বুদু ওয়া লাকা নুছাল্লি ওয়া নাসজুদু ওয়া ইলাইকা নাস’আ ওয়া নাহফিদু ওয়া নারজু রাহমাতাকা ওয়া নাখশা আজাবাকা ইন্না আজাবাকা বিল কুফফারি মুলহিক।",
    meaningBn: "হে আল্লাহ! আমরা আপনার সাহায্য চাই, আপনার কাছে ক্ষমা প্রার্থনা করি, আপনার উপর বিশ্বাস রাখি, আপনার উপর ভরসা করি, আপনার উত্তম প্রশংসা করি, আপনার কৃতজ্ঞতা প্রকাশ করি, অকৃতজ্ঞ হই না এবং যারা আপনার অবাধ্য হয় তাদের সাথে সম্পর্ক ছিন্ন করি ও পরিত্যাগ করি। হে আল্লাহ! আমরা আপনারই ইবাদত করি, আপনার জন্যই নামাজ পড়ি ও সেজদা করি, আপনার দিকেই ধাবিত হই ও খিদমতে প্রস্তুত থাকি। আমরা আপনার রহমতের আশা করি এবং আপনার শাস্তিকে ভয় পাই। নিশ্চয়ই আপনার শাস্তি কাফেরদের গ্রাস করবে।",
    meaningEn: "O Allah, indeed we seek Your help and we ask Your forgiveness, and we believe in You, and we rely upon You, and we praise You in the best way, and we thank You, and we are not ungrateful to You, and we cast off and leave whoever disobeys You. O Allah, You alone we worship, and to You we pray and prostrate, and to You we speed and strive. We hope for Your mercy and we fear Your punishment; indeed, Your punishment will overtake the disbelievers."
  }
];

// Helper vector rendering for the postures dynamically
const PostureSVG: React.FC<{ type: string; className?: string }> = ({ type, className = "h-40 w-40" }) => {
  const baseLineColor = "stroke-indigo-500 dark:stroke-indigo-400";
  const glowColor = "stroke-indigo-400 dark:stroke-indigo-300";

  switch (type) {
    case "standing":
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none">
          {/* Head */}
          <circle cx="50" cy="20" r="6" className={baseLineColor} strokeWidth="3" />
          {/* Neck */}
          <line x1="50" y1="26" x2="50" y2="30" className={baseLineColor} strokeWidth="3" />
          {/* Torso */}
          <line x1="50" y1="30" x2="50" y2="65" className={baseLineColor} strokeWidth="3" />
          {/* Folded Hands on chest / navel */}
          <path d="M 42,38 C 45,42, 55,42, 58,38" className={glowColor} strokeWidth="3" strokeLinecap="round" />
          <line x1="42" y1="38" x2="50" y2="30" className={baseLineColor} strokeWidth="2" />
          <line x1="58" y1="38" x2="50" y2="30" className={baseLineColor} strokeWidth="2" />
          {/* Legs */}
          <line x1="46" y1="65" x2="46" y2="90" className={baseLineColor} strokeWidth="3" strokeLinecap="round" />
          <line x1="54" y1="65" x2="54" y2="90" className={baseLineColor} strokeWidth="3" strokeLinecap="round" />
          {/* Feet */}
          <line x1="46" y1="90" x2="42" y2="90" className={glowColor} strokeWidth="3" strokeLinecap="round" />
          <line x1="54" y1="90" x2="58" y2="90" className={glowColor} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "ruku":
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none">
          {/* Head leaning flat */}
          <circle cx="28" cy="40" r="6" className={baseLineColor} strokeWidth="3" />
          {/* Flat horizontal back */}
          <line x1="34" y1="40" x2="70" y2="40" className={baseLineColor} strokeWidth="3" strokeLinecap="round" />
          {/* Hand reaching knees */}
          <line x1="50" y1="40" x2="40" y2="68" className={glowColor} strokeWidth="3" strokeLinecap="round" />
          {/* Vertical Legs */}
          <line x1="70" y1="40" x2="70" y2="85" className={baseLineColor} strokeWidth="3" strokeLinecap="round" />
          <line x1="64" y1="40" x2="64" y2="85" className={baseLineColor} strokeWidth="2" />
          {/* Feet */}
          <line x1="70" y1="85" x2="76" y2="85" className={glowColor} strokeWidth="3" strokeLinecap="round" />
          <line x1="64" y1="85" x2="58" y2="85" className={baseLineColor} strokeWidth="2" />
        </svg>
      );
    case "sajdah":
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none">
          {/* Ground level reference */}
          <line x1="10" y1="85" x2="90" y2="85" stroke="currentColor" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1" />
          {/* Head on ground */}
          <circle cx="25" cy="80" r="5" className={glowColor} strokeWidth="3" />
          {/* Hands on ground */}
          <path d="M 32,80 L 36,70 C 40,65, 45,65, 50,75" className={baseLineColor} strokeWidth="3" strokeLinecap="round" />
          {/* Back/Spine rising and bending */}
          <path d="M 25,75 C 30,55, 60,50, 70,72" className={baseLineColor} strokeWidth="3" strokeLinecap="round" />
          {/* Knees touching ground */}
          <path d="M 70,72 L 75,83" className={baseLineColor} strokeWidth="3" strokeLinecap="round" />
          {/* Folded toes */}
          <path d="M 75,83 L 83,83" className={glowColor} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "sitting":
    default:
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none">
          {/* Sitting Ground reference */}
          <line x1="10" y1="85" x2="90" y2="85" stroke="currentColor" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1" />
          {/* Head upright */}
          <circle cx="50" cy="35" r="6" className={baseLineColor} strokeWidth="3" />
          {/* Torso straight */}
          <line x1="50" y1="41" x2="50" y2="70" className={baseLineColor} strokeWidth="3" />
          {/* Knees and thigh horizontal */}
          <path d="M 50,70 L 32,74 C 28,75, 28,82, 35,82" className={baseLineColor} strokeWidth="3" strokeLinecap="round" />
          {/* Hands resting on knees */}
          <line x1="44" y1="50" x2="33" y2="74" className={glowColor} strokeWidth="3" strokeLinecap="round" />
          {/* Seated feet */}
          <path d="M 50,70 L 68,82 L 75,82" className={baseLineColor} strokeWidth="3" strokeLinecap="round" strokeJoin="round" />
        </svg>
      );
  }
};

export const NamazShikhkha: React.FC<NamazShikhkhaProps> = ({ language, themeClasses }) => {
  const [activeTab, setActiveTab] = useState<"prayers" | "steps" | "duas">("prayers");
  const [selectedPrayer, setSelectedPrayer] = useState<PrayerDetail | null>(PRAYERS[0]);
  const [activeStep, setActiveStep] = useState<number>(1);
  const [selectedDua, setSelectedDua] = useState<NamazDua | null>(NAMAZ_DUAS[0]);
  
  // Audios state for Namaz formulas
  const [isPlaying, setIsPlaying] = useState<string | null>(null);
  const [speechUtterance, setSpeechUtterance] = useState<SpeechSynthesisUtterance | null>(null);

  // Play pronunciation via Browser Speech API
  const playDuaSpeech = (text: string, id: string) => {
    if (isPlaying === id) {
      window.speechSynthesis.cancel();
      setIsPlaying(null);
      return;
    }

    window.speechSynthesis.cancel();
    
    // Check if the text is Arabic or Bangla to set appropriate voice
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Safely look for Arabic voice if speaking Arabic, otherwise Bengali/English
    const isAr = /[\u0600-\u06FF]/.test(text);
    if (isAr) {
      utterance.lang = "ar-SA";
      utterance.rate = 0.75; // slower for proper pronunciation
    } else {
      utterance.lang = "bn-BD";
      utterance.rate = 0.85;
    }

    utterance.onend = () => {
      setIsPlaying(null);
    };

    utterance.onerror = () => {
      setIsPlaying(null);
    };

    setSpeechUtterance(utterance);
    setIsPlaying(id);
    window.speechSynthesis.speak(utterance);
  };

  const handleStopSpeech = () => {
    window.speechSynthesis.cancel();
    setIsPlaying(null);
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Dynamic Navigation Sub-Bar */}
      <div className={`p-4 border-b ${themeClasses.border} ${themeClasses.headerBg} shrink-0 flex items-center justify-between flex-wrap gap-3`}>
        <div className="flex items-center space-x-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <h2 className={`text-sm font-bold ${themeClasses.textMain}`}>
            {language === "bn" ? "হানাফী মাযহাব মতে নামাজ শিক্ষা পোর্টাল" : "Hanafi Salat Shikhkha Portal"}
          </h2>
        </div>

        {/* Navigation Tabs */}
        <div className={`flex items-center space-x-1 ${themeClasses.buttonBg} p-1 rounded-xl text-xs font-semibold`}>
          <button
            onClick={() => setActiveTab("prayers")}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center space-x-1.5 ${
              activeTab === "prayers" ? "bg-indigo-600 text-white shadow-sm" : `${themeClasses.textSub} hover:${themeClasses.textMain}`
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>{language === "bn" ? "নামাজের প্রকার ও নিয়ত" : "Prayers & Niyats"}</span>
          </button>
          <button
            onClick={() => setActiveTab("steps")}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center space-x-1.5 ${
              activeTab === "steps" ? "bg-indigo-600 text-white shadow-sm" : `${themeClasses.textSub} hover:${themeClasses.textMain}`
            }`}
          >
            <Activity className="h-3.5 w-3.5" />
            <span>{language === "bn" ? "ধাপে ধাপে নামাজ শিক্ষা" : "Step-by-Step Salat"}</span>
          </button>
          <button
            onClick={() => setActiveTab("duas")}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center space-x-1.5 ${
              activeTab === "duas" ? "bg-indigo-600 text-white shadow-sm" : `${themeClasses.textSub} hover:${themeClasses.textMain}`
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>{language === "bn" ? "প্রয়োজনীয় দোয়া সমূহ" : "Dua & Tasbeeh"}</span>
          </button>
        </div>
      </div>

      {/* Main Panel View Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 select-scrollbar">
        
        {/* VIEW 1: PRAYERS & NIYATS */}
        {activeTab === "prayers" && (
          <div className="max-w-6xl mx-auto space-y-6">
            
            {/* Quick Banner Alert */}
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs flex items-start space-x-3 text-left">
              <Info className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-amber-700 dark:text-amber-300">হানাফী মাযহাব নির্দেশিকা (Hanafi Jurisprudence Guidelines)</p>
                <p className="text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  এই নামাজ শিক্ষা পোর্টালটি সম্পূর্ণ নির্ভুলভাবে এবং হানাফী মাযহাবের চূড়ান্ত সিদ্ধান্ত অনুযায়ী প্রণয়ন করা হয়েছে। এখানে পাঁচ ওয়াক্ত নামাজ ছাড়াও জুম’আ, বেতের নামাজে দোয়ায়ে কুনুত, ঈদের অতিরিক্ত ৬ তাকবীর পদ্ধতি এবং জানাজার নামাজের তাকবীর সহ বিস্তারিত বিবরণ দেওয়া রয়েছে।
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left Column: Prayers Checklist Selector */}
              <div className="space-y-2 lg:col-span-1">
                <span className={`text-[10px] font-mono uppercase tracking-wider ${themeClasses.textMuted} block mb-2`}>
                  Select Salat / নামাজ নির্বাচন করুন
                </span>
                {PRAYERS.map(p => (
                  <button
                    key={p.id}
                    onClick={() => setSelectedPrayer(p)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                      selectedPrayer?.id === p.id 
                        ? `${themeClasses.card} border-indigo-500 bg-indigo-500/5 shadow`
                        : `${themeClasses.card} opacity-80 hover:opacity-100 hover:border-indigo-500/20`
                    }`}
                  >
                    <div>
                      <h4 className={`text-xs font-bold ${themeClasses.textMain}`}>{p.nameBn}</h4>
                      <p className={`text-[10px] ${themeClasses.textSub} mt-1`}>
                        Total {p.totalRakats > 0 ? `${p.totalRakats} Rakats` : "Standing Only"} • {language === "bn" ? "রাকাত সংখ্যা" : "Rakats"}
                      </p>
                    </div>
                    <ChevronRight className={`h-4 w-4 transition-transform ${selectedPrayer?.id === p.id ? "text-indigo-400 translate-x-1" : "text-slate-500"}`} />
                  </button>
                ))}
              </div>

              {/* Right Column: Prayer Specifications Details Card */}
              {selectedPrayer && (
                <div className="lg:col-span-2 space-y-6">
                  <div className={`p-6 rounded-2xl border ${themeClasses.card} shadow-xl space-y-6 text-left relative overflow-hidden`}>
                    
                    {/* Glowing Accent Badge */}
                    <div className="absolute top-0 right-0 h-2 w-32 bg-indigo-600 rounded-bl-xl" />

                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-full">
                          {selectedPrayer.nameEn}
                        </span>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                          Hanafi Rule
                        </span>
                      </div>
                      <h3 className={`text-xl font-bold ${themeClasses.textMain} tracking-tight mt-2`}>
                        {selectedPrayer.nameBn} ({language === "bn" ? "নামাজের রাকাত ও নিয়ত" : "Rakats & Intentions"})
                      </h3>
                    </div>

                    {/* Rakat Breakdown details */}
                    <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <span className={`text-[9px] font-mono uppercase ${themeClasses.textMuted}`}>Total Rakats (মোট রাকাত)</span>
                        <p className="text-sm font-bold text-indigo-400 mt-1">
                          {selectedPrayer.totalRakats > 0 ? `${selectedPrayer.totalRakats} রাকাত নামাজ` : "ফরজে কেফায়া (দাঁড়ানো)"}
                        </p>
                      </div>
                      <div>
                        <span className={`text-[9px] font-mono uppercase ${themeClasses.textMuted}`}>Rakat Details (রাকাত বিবরণ)</span>
                        <p className={`text-xs ${themeClasses.textMain} font-semibold mt-1`}>
                          {selectedPrayer.rakatDetailsBn}
                        </p>
                      </div>
                    </div>

                    {/* Virtues */}
                    <div className="space-y-1.5">
                      <h4 className="text-xs font-bold text-indigo-400 flex items-center space-x-1.5">
                        <Sparkles className="h-4 w-4 text-indigo-400" />
                        <span>{language === "bn" ? "নামাজের গুরুত্ব ও ফজিলত" : "Importance & Blessings"}</span>
                      </h4>
                      <p className={`text-xs ${themeClasses.textSub} leading-relaxed`}>
                        {language === "bn" ? selectedPrayer.fajilotBn : selectedPrayer.fajilotEn}
                      </p>
                    </div>

                    {/* Niyat Card */}
                    <div className="border-t border-slate-800 pt-6 space-y-4">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-indigo-400 flex items-center space-x-1.5">
                          <Compass className="h-4 w-4 text-indigo-400" />
                          <span>{language === "bn" ? "নামাজের নিয়ত (Niyat)" : "Niyat / Intention"}</span>
                        </h4>

                        {/* Speech Pronounce Button */}
                        <button
                          onClick={() => playDuaSpeech(selectedPrayer.niyatAr, selectedPrayer.id)}
                          className={`p-2 rounded-xl border flex items-center space-x-1.5 text-xs font-bold cursor-pointer transition-all ${
                            isPlaying === selectedPrayer.id 
                              ? "bg-rose-500/20 text-rose-400 border-rose-500/30" 
                              : themeClasses.buttonBg
                          }`}
                        >
                          {isPlaying === selectedPrayer.id ? (
                            <>
                              <Pause className="h-3.5 w-3.5 animate-pulse" />
                              <span>{language === "bn" ? "থামুন" : "Pause"}</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="h-3.5 w-3.5" />
                              <span>{language === "bn" ? "আরবি উচ্চারণ শুনুন" : "Hear Arabic"}</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Arabic Niyat text */}
                      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-right leading-relaxed select-all">
                        <p className="text-lg font-arabic font-bold text-slate-100 tracking-wide">
                          {selectedPrayer.niyatAr}
                        </p>
                      </div>

                      {/* Bangla Pronounce */}
                      <div className="space-y-1 text-xs">
                        <span className={`text-[10px] font-mono ${themeClasses.textMuted} uppercase`}>বাংলা উচ্চারণ (Pronunciation):</span>
                        <p className={`${themeClasses.textSub} font-semibold leading-relaxed`}>{selectedPrayer.niyatBn}</p>
                      </div>

                      {/* Meaning block */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                        <div className="space-y-1 text-xs">
                          <span className={`text-[10px] font-mono ${themeClasses.textMuted} uppercase`}>বাংলা অর্থ (Meaning):</span>
                          <p className="text-amber-500 dark:text-amber-200/90 leading-relaxed font-normal">{selectedPrayer.niyatBnMeaning}</p>
                        </div>
                        <div className="space-y-1 text-xs border-l border-slate-800 pl-4">
                          <span className={`text-[10px] font-mono ${themeClasses.textMuted} uppercase`}>English Meaning:</span>
                          <p className={`${themeClasses.textMuted} italic leading-relaxed`}>{selectedPrayer.niyatEnMeaning}</p>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              )}

            </div>
          </div>
        )}

        {/* VIEW 2: STEP BY STEP NAMAZ GUIDE */}
        {activeTab === "steps" && (
          <div className="max-w-6xl mx-auto space-y-6">
            
            {/* Visual Steps Navigation Bar */}
            <div className="flex items-center space-x-1 overflow-x-auto pb-2 select-scrollbar shrink-0">
              {STEPS.map(s => (
                <button
                  key={s.stepNumber}
                  onClick={() => setActiveStep(s.stepNumber)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer border ${
                    activeStep === s.stepNumber
                      ? "bg-indigo-600 text-white border-indigo-500 shadow-md"
                      : `${themeClasses.buttonBg}`
                  }`}
                >
                  {s.stepNumber}. {language === "bn" ? s.titleBn.split(" (")[0] : s.titleEn.split(" (")[0]}
                </button>
              ))}
            </div>

            {/* Dynamic Step detail presenter card */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start text-left">
              
              {/* Left Section: Posture Graphic Illustrator */}
              <div className={`p-6 rounded-2xl border ${themeClasses.card} shadow-xl flex flex-col items-center justify-center space-y-4 lg:col-span-1`}>
                <span className={`text-[10px] font-mono uppercase tracking-wider ${themeClasses.textMuted} text-center`}>
                  Namaz Posture / সঠিক শারীরিক অবস্থান
                </span>

                <div className="h-48 w-48 rounded-full bg-slate-900/60 border border-slate-800 flex items-center justify-center relative group">
                  <PostureSVG type={STEPS[activeStep - 1].svgType} className="h-40 w-40 text-indigo-400 group-hover:scale-105 transition-all" />
                  
                  {/* Decorative compass lines representing Qiblah */}
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 flex flex-col items-center">
                    <span className="text-[8px] font-mono text-emerald-400 font-bold uppercase tracking-widest">Qiblah (কেবলা)</span>
                    <span className="h-3 w-0.5 bg-emerald-500/70" />
                  </div>
                </div>

                <div className="text-center">
                  <p className={`text-xs font-bold ${themeClasses.textMain}`}>
                    {STEPS[activeStep - 1].titleBn}
                  </p>
                  <p className={`text-[10px] ${themeClasses.textSub} mt-1`}>
                    ধাপ {activeStep} / {STEPS.length}
                  </p>
                </div>

                <div className="flex items-center justify-between w-full pt-4 border-t border-slate-800">
                  <button
                    onClick={() => setActiveStep(prev => Math.max(1, prev - 1))}
                    disabled={activeStep === 1}
                    className="p-2 rounded-xl border hover:bg-slate-900 cursor-pointer disabled:opacity-40 disabled:pointer-events-none transition-all"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <span className="text-xs font-mono font-bold text-indigo-400">Step {activeStep}</span>
                  <button
                    onClick={() => setActiveStep(prev => Math.min(STEPS.length, prev + 1))}
                    disabled={activeStep === STEPS.length}
                    className="p-2 rounded-xl border hover:bg-slate-900 cursor-pointer disabled:opacity-40 disabled:pointer-events-none transition-all"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Right Section: Instructions, Recitations, Translations */}
              <div className="lg:col-span-2 space-y-4">
                <div className={`p-6 rounded-2xl border ${themeClasses.card} shadow-xl space-y-5`}>
                  
                  {/* Action Banner */}
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3 flex-wrap gap-3">
                    <div>
                      <h3 className={`text-lg font-bold ${themeClasses.textMain}`}>
                        {language === "bn" ? STEPS[activeStep - 1].titleBn : STEPS[activeStep - 1].titleEn}
                      </h3>
                      <p className={`text-xs ${themeClasses.textSub} mt-0.5`}>
                        {language === "bn" ? "ধাপ ভিত্তিক সঠিক আমল ও তাসবীহ" : "Accurate posture and vocal formulas"}
                      </p>
                    </div>

                    {/* Audio Player for Steps */}
                    <button
                      onClick={() => playDuaSpeech(STEPS[activeStep - 1].recitationAr, `step-${activeStep}`)}
                      className={`p-2 rounded-xl border flex items-center space-x-1.5 text-xs font-bold cursor-pointer transition-all ${
                        isPlaying === `step-${activeStep}` 
                          ? "bg-rose-500/20 text-rose-400 border-rose-500/30" 
                          : themeClasses.buttonBg
                      }`}
                    >
                      {isPlaying === `step-${activeStep}` ? (
                        <>
                          <Pause className="h-3.5 w-3.5 animate-pulse" />
                          <span>{language === "bn" ? "থামুন" : "Pause"}</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="h-3.5 w-3.5" />
                          <span>{language === "bn" ? "উচ্চারণ শুনুন" : "Play Sound"}</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Physical posture instructions description */}
                  <div className="space-y-1.5">
                    <h4 className="text-xs font-bold text-indigo-400 flex items-center space-x-1.5">
                      <User className="h-4 w-4 text-indigo-400" />
                      <span>{language === "bn" ? "শারীরিক নিয়মাবলী ও বিবরণ" : "Physical Posture Rules"}</span>
                    </h4>
                    <p className={`text-xs ${themeClasses.textSub} leading-relaxed`}>
                      {language === "bn" ? STEPS[activeStep - 1].descriptionBn : STEPS[activeStep - 1].descriptionEn}
                    </p>
                  </div>

                  {/* Verbal Recitations */}
                  <div className="border-t border-slate-800 pt-5 space-y-4">
                    <div className="space-y-1.5">
                      <h4 className="text-xs font-bold text-indigo-400 flex items-center space-x-1.5">
                        <FileText className="h-4 w-4 text-indigo-400" />
                        <span>{language === "bn" ? "আরবি উচ্চারণ ও তাসবীহ" : "Arabic Recitation / Tasbeeh"}</span>
                      </h4>
                      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-right select-all">
                        <p className="text-lg font-arabic font-bold text-slate-100 leading-relaxed tracking-wide">
                          {STEPS[activeStep - 1].recitationAr}
                        </p>
                      </div>
                    </div>

                    {/* Bangla Transliteration */}
                    <div className="space-y-1 text-xs">
                      <span className={`text-[10px] font-mono ${themeClasses.textMuted} uppercase`}>বাংলা উচ্চারণ (Pronunciation):</span>
                      <p className={`${themeClasses.textSub} font-semibold leading-relaxed`}>{STEPS[activeStep - 1].recitationBn}</p>
                    </div>

                    {/* Translations */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div className="space-y-1 text-xs">
                        <span className={`text-[10px] font-mono ${themeClasses.textMuted} uppercase`}>বাংলা অর্থ (Bangla Meaning):</span>
                        <p className="text-amber-500 dark:text-amber-200/90 leading-relaxed font-normal">{STEPS[activeStep - 1].meaningBn}</p>
                      </div>
                      <div className="space-y-1 text-xs border-l border-slate-800 pl-4">
                        <span className={`text-[10px] font-mono ${themeClasses.textMuted} uppercase`}>English Meaning:</span>
                        <p className={`${themeClasses.textMuted} italic leading-relaxed`}>{STEPS[activeStep - 1].meaningEn}</p>
                      </div>
                    </div>

                  </div>

                </div>
              </div>

            </div>
          </div>
        )}

        {/* VIEW 3: CORE NAMAZ DUAS HUB */}
        {activeTab === "duas" && (
          <div className="max-w-6xl mx-auto space-y-6">
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left Column: Duas select rail */}
              <div className="space-y-2 lg:col-span-1 text-left">
                <span className={`text-[10px] font-mono uppercase tracking-wider ${themeClasses.textMuted} block mb-2`}>
                  Namaz Duas / নামাজের গুরুত্বপূর্ণ দোয়া সমূহ
                </span>
                {NAMAZ_DUAS.map(d => (
                  <button
                    key={d.id}
                    onClick={() => setSelectedDua(d)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                      selectedDua?.id === d.id 
                        ? `${themeClasses.card} border-indigo-500 bg-indigo-500/5 shadow`
                        : `${themeClasses.card} opacity-80 hover:opacity-100 hover:border-indigo-500/20`
                    }`}
                  >
                    <div>
                      <h4 className={`text-xs font-bold ${themeClasses.textMain}`}>{d.nameBn}</h4>
                      <p className={`text-[10px] ${themeClasses.textSub} mt-1`}>
                        {d.nameEn}
                      </p>
                    </div>
                    <ChevronRight className={`h-4 w-4 transition-transform ${selectedDua?.id === d.id ? "text-indigo-400 translate-x-1" : "text-slate-500"}`} />
                  </button>
                ))}
              </div>

              {/* Right Column: Dua Detailed presenter card with play-back */}
              {selectedDua && (
                <div className="lg:col-span-2 text-left">
                  <div className={`p-6 rounded-2xl border ${themeClasses.card} shadow-xl space-y-6 relative overflow-hidden`}>
                    
                    {/* Glowing highlight indicator */}
                    <div className="absolute top-0 right-0 h-2 w-32 bg-emerald-500 rounded-bl-xl animate-pulse" />

                    <div className="flex items-center justify-between border-b border-slate-800 pb-3 flex-wrap gap-3">
                      <div>
                        <h3 className={`text-lg font-bold ${themeClasses.textMain}`}>
                          {selectedDua.nameBn}
                        </h3>
                        <p className={`text-xs ${themeClasses.textSub} mt-0.5`}>
                          {selectedDua.nameEn}
                        </p>
                      </div>

                      {/* Playback Control button */}
                      <button
                        onClick={() => playDuaSpeech(selectedDua.arabic, selectedDua.id)}
                        className={`p-2.5 rounded-xl border flex items-center space-x-1.5 text-xs font-bold cursor-pointer transition-all ${
                          isPlaying === selectedDua.id 
                            ? "bg-rose-500/20 text-rose-400 border-rose-500/30 shadow" 
                            : themeClasses.buttonBg
                        }`}
                      >
                        {isPlaying === selectedDua.id ? (
                          <>
                            <Pause className="h-4 w-4 animate-pulse" />
                            <span>{language === "bn" ? "থামুন (Pause)" : "Pause"}</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-4 w-4 text-emerald-400" />
                            <span>{language === "bn" ? "আরবি তাসবীহ শুনুন" : "Hear Supplication"}</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Complete Supplication Arabic script */}
                    <div className="space-y-1.5">
                      <span className={`text-[10px] font-mono ${themeClasses.textMuted} uppercase`}>আরবি দোয়া টেক্সট (Arabic Text):</span>
                      <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 text-right leading-relaxed select-all">
                        <p className="text-xl font-arabic font-medium text-slate-100 tracking-wide leading-loose">
                          {selectedDua.arabic}
                        </p>
                      </div>
                    </div>

                    {/* Supplication Bengali Pronounce */}
                    <div className="space-y-1 text-xs">
                      <span className={`text-[10px] font-mono ${themeClasses.textMuted} uppercase`}>বাংলা উচ্চারণ (Bengali Pronunciation):</span>
                      <p className={`${themeClasses.textSub} font-semibold leading-relaxed`}>
                        {selectedDua.pronounceBn}
                      </p>
                    </div>

                    {/* Meanings */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-800 pt-5">
                      <div className="space-y-1 text-xs">
                        <span className={`text-[10px] font-mono ${themeClasses.textMuted} uppercase`}>বাংলা অনুবাদ (Bengali Meaning):</span>
                        <p className="text-amber-500 dark:text-amber-200/90 leading-relaxed font-normal">
                          {selectedDua.meaningBn}
                        </p>
                      </div>
                      <div className="space-y-1 text-xs border-l border-slate-800 pl-4">
                        <span className={`text-[10px] font-mono ${themeClasses.textMuted} uppercase`}>English Meaning:</span>
                        <p className={`${themeClasses.textMuted} italic leading-relaxed`}>
                          {selectedDua.meaningEn}
                        </p>
                      </div>
                    </div>

                  </div>
                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
};
