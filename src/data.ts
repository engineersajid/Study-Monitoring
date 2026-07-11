import { ScheduleItem, Quote } from "./types";

export const DEFAULT_SCHEDULE_ITEMS: Omit<ScheduleItem, "title">[] = [
  { id: "1", time: "04:30 AM - 05:15 AM", category: "prayer", isCompleted: false },
  { id: "2", time: "05:15 AM - 05:45 AM", category: "rest", isCompleted: false },
  { id: "3", time: "05:45 AM - 07:45 AM", category: "thesis", isCompleted: false },
  { id: "4", time: "07:45 AM - 08:30 AM", category: "nutrition", isCompleted: false },
  { id: "5", time: "08:30 AM - 10:30 AM", category: "ielts", isCompleted: false },
  { id: "6", time: "10:30 AM - 12:30 PM", category: "flutter", isCompleted: false },
  { id: "7", time: "12:30 PM - 01:15 PM", category: "prayer", isCompleted: false },
  { id: "8", time: "01:15 PM - 01:45 PM", category: "nutrition", isCompleted: false },
  { id: "9", time: "01:45 PM - 03:30 PM", category: "rest", isCompleted: false },
  { id: "10", time: "03:30 PM - 03:45 PM", category: "prayer", isCompleted: false },
  { id: "11", time: "03:45 PM - 05:20 PM", category: "nutrition", isCompleted: false },
  { id: "12", time: "05:20 PM - 06:50 PM", category: "ielts", isCompleted: false },
  { id: "13", time: "06:50 PM - 07:15 PM", category: "prayer", isCompleted: false },
  { id: "14", time: "07:15 PM - 08:15 PM", category: "ielts", isCompleted: false },
  { id: "15", time: "08:15 PM - 08:45 PM", category: "prayer", isCompleted: false },
  { id: "16", time: "08:45 PM - 09:30 PM", category: "nutrition", isCompleted: false },
  { id: "17", time: "09:30 PM - 10:00 PM", category: "ielts", isCompleted: false },
  { id: "18", time: "10:00 PM - 11:00 PM", category: "flutter", isCompleted: false },
  { id: "19", time: "11:00 PM - 11:45 PM", category: "thesis", isCompleted: false },
  { id: "20", time: "11:45 PM - 12:00 AM", category: "rest", isCompleted: false }
];

export const SCHEDULE_TITLES: Record<string, { en: string; bn: string; ja: string }> = {
  "1": {
    en: "Wakeup, Fresh, Fajr Prayer",
    bn: "ঘুম থেকে উঠা, ফ্রেশ হওয়া এবং ফজর সালাত",
    ja: "起床、リフレッシュ、ファジュル礼拝"
  },
  "2": {
    en: "Spinal Exercise & Stretching (PLID Management)",
    bn: "মেরুদণ্ডের ব্যায়াম ও স্ট্রেচিং (PLID ব্যবস্থাপনা)",
    ja: "脊椎のエクササイズとストレッチ（PLID腰痛管理）"
  },
  "3": {
    en: "Thesis & ML Model Training (Spinal rest alert every 45 mins)",
    bn: "থিসিস ও মেশিন লার্নিং মডেল ট্রেনিং (প্রতি ৪৫ মিনিটে মেরুদণ্ডের বিশ্রাম)",
    ja: "論文執筆＆MLモデルのトレーニング（45分ごとの脊椎休息）"
  },
  "4": {
    en: "Healthy Light Breakfast (No heavy carbs to prevent fatigue)",
    bn: "স্বাস্থ্যকর হালকা সকালের নাস্তা (ক্লান্তি এড়াতে ভারী কার্বস ছাড়া)",
    ja: "健康的な軽い朝食（疲労を防ぐため重い炭水化物は避ける）"
  },
  "5": {
    en: "IELTS Self-Study (Reading & Listening)",
    bn: "আইইএলটিএস স্ব-শিক্ষা (রিডিং এবং লিসেনিং)",
    ja: "IELTS自主学習（リーディング＆リスニング）"
  },
  "6": {
    en: "Flutter Coding Practice (Ergonomic chair setup)",
    bn: "ফ্লাটার কোডিং প্র্যাকটিস (এরগনোমিক চেয়ার সেটআপ)",
    ja: "Flutterコーディング練習（人間工学椅子のセットアップ）"
  },
  "7": {
    en: "Zohr Prayer & Refreshment",
    bn: "যোহর সালাত ও রিফ্রেশমেন্ট",
    ja: "ズフル礼拝＆休憩"
  },
  "8": {
    en: "Light Lunch (Low Rice, High Protein)",
    bn: "হালকা দুপুরের খাবার (কম ভাত, উচ্চ প্রোটিন)",
    ja: "軽い昼食（低炭水化物の米、高タンパク質）"
  },
  "9": {
    en: "Mandatory No-Screen Bed Rest for Spine Recovery",
    bn: "মেরুদণ্ড পুনরুদ্ধারের জন্য বাধ্যতামূলক নো-স্ক্রিন বিছানায় বিশ্রাম",
    ja: "脊椎回復のための強制画面オフ・ベッド休息"
  },
  "10": {
    en: "Asr Prayer",
    bn: "আসর সালাত",
    ja: "アスル礼拝"
  },
  "11": {
    en: "Standing Cooking Session & Evening Walk Prep",
    bn: "দাঁড়িয়ে রান্নার সেশন এবং সন্ধ্যার হাঁটার প্রস্তুতি",
    ja: "立位での料理セッション＆夕方のウォーキング準備"
  },
  "12": {
    en: "IELTS Speaking & Writing + Outdoor Walking (15 mins spine relaxation)",
    bn: "আইইএলটিএস স্পিকিং ও রাইটিং + বাইরে হাঁটা (১৫ মিনিট মেরুদণ্ডের শিথিলতা)",
    ja: "IELTSスピーキング＆ライティング＋屋外ウォーキング（15分間背骨を休める）"
  },
  "13": {
    en: "Maghrib Prayer & Herbal Tea Break",
    bn: "মাগরিব সালাত ও ভেষজ চা বিরতি",
    ja: "マグリブ礼拝＆ハーブティー休憩"
  },
  "14": {
    en: "IELTS Deep Focus Session",
    bn: "আইইএলটিএস গভীর মনোযোগ সেশন",
    ja: "IELTSディープフォーカスセッション"
  },
  "15": {
    en: "Esha Prayer",
    bn: "এশা সালাত",
    ja: "イシャー礼拝"
  },
  "16": {
    en: "Light Dinner & Family Time",
    bn: "হালকা রাতের খাবার এবং পারিবারিক সময়",
    ja: "軽い夕食＆家族との時間"
  },
  "17": {
    en: "Online IELTS Live Class",
    bn: "অনলাইন আইইএলটিএস লাইভ ক্লাস",
    ja: "オンラインIELTSライブクラス"
  },
  "18": {
    en: "Flutter Course Videos (Recorded Study)",
    bn: "ফ্লাটার কোর্স ভিডিও (রেকর্ডকৃত অধ্যয়ন)",
    ja: "Flutter講義ビデオ（録画学習）"
  },
  "19": {
    en: "Thesis Wrap-up & Git Commit Backup",
    bn: "থিসিস সমাপ্তি ও গিট কমিট ব্যাকআপ",
    ja: "論文まとめ＆Gitコミットバックアップ"
  },
  "20": {
    en: "Digital Detox & Sleep Routine",
    bn: "ডিজিটাল ডিটক্স এবং ঘুমের রুটিন",
    ja: "デジタルデトックス＆睡眠ルーティン"
  }
};

export const MOTIVATIONAL_QUOTES: Quote[] = [
  {
    id: "q1",
    category: "hadith",
    text: {
      en: "There are two blessings which many people lose: health and free time.",
      bn: "এমন দুটি নিয়ামত রয়েছে যা অনেক মানুষই হেলায় হারায়: সুস্থতা এবং অবসর সময়।",
      ja: "多くの人々が失い、大切にしない二つの恩恵があります。それは、健康と余暇の時間です。"
    },
    source: {
      en: "Prophet Muhammad (ﷺ) | Sahih Al-Bukhari",
      bn: "মহানবী হযরত মুহাম্মদ (সাঃ) | সহীহ আল-বুখারী",
      ja: "預言者ムハンマド（ﷺ）| サヒーハ・アル＝ブハーリー"
    }
  },
  {
    id: "q2",
    category: "hadith",
    text: {
      en: "Ask Allah for forgiveness and health, for after faith, no one is given anything better than health.",
      bn: "আল্লাহর কাছে ক্ষমা এবং সুস্থতা প্রার্থনা করো, কেননা ঈমানের পর সুস্থতার চেয়ে বড় কোনো নিয়ামত কাউকে দেওয়া হয়নি।",
      ja: "アッラーに赦しと健康を求めなさい。信仰の後に、健康より優れたものを与えられた者はいません。"
    },
    source: {
      en: "Prophet Muhammad (ﷺ) | Sunan At-Tirmidhi",
      bn: "মহানবী হযরত মুহাম্মদ (সাঃ) | সুনান আত-তিরমিজী",
      ja: "預言者ムハンマド（ﷺ）| スナン・アッ＝ティルミズィー"
    }
  },
  {
    id: "q3",
    category: "hadith",
    text: {
      en: "The strong believer is better and more beloved to Allah than the weak believer, while there is good in both.",
      bn: "দুর্বল মুমিনের চেয়ে শক্তিশালী মুমিন আল্লাহর কাছে অধিক উত্তম ও প্রিয়, তবে উভয়ের মধ্যেই কল্যাণ রয়েছে।",
      ja: "強い信者は、弱い信者よりもアッラーにとって優れており、より愛されていますが、両者ともに善があります。"
    },
    source: {
      en: "Prophet Muhammad (ﷺ) | Sahih Muslim",
      bn: "মহানবী হযরত মুহাম্মদ (সাঃ) | সহীহ মুসলিম",
      ja: "預言者ムハンマド（ﷺ）| サヒーハ・ムスリム"
    }
  },
  {
    id: "q4",
    category: "hadith",
    text: {
      en: "No fatigue, nor disease, nor sorrow, nor sadness, nor hurt, nor distress befalls a Muslim, even if it were the prick of a thorn, but that Allah expiates some of his sins for that.",
      bn: "মুসলিম ব্যক্তি যে কোনো ক্লান্তি, রোগ, শোক, দুঃখ, আঘাত বা উদ্বেগের শিকার হয়—এমনকি তার পায়ে যে কাঁটা বিধে—তার বিনিময়ে আল্লাহ তার কিছু গুনাহ মাফ করে দেন।",
      ja: "ムスリムが受ける疲労、病気、悲しみ、憂い、痛み、あるいは苦しみは、たとえ一本の棘が刺さることであっても、それによってアッラーは彼の罪のいくらかを償われます。"
    },
    source: {
      en: "Prophet Muhammad (ﷺ) | Sahih Al-Bukhari",
      bn: "মহানবী হযরত মুহাম্মদ (সাঃ) | সহীহ আল-বুখারী",
      ja: "預言者ムハンマド（ﷺ）| サヒーハ・アル＝ブハーリー"
    }
  },
  {
    id: "q5",
    category: "productivity",
    text: {
      en: "Put down the phone. Your screen will not remember your scrolling, but your thesis and ML models will remember your focus.",
      bn: "ফোনটা রাখুন। আপনার স্ক্রল করার কথা স্ক্রিন মনে রাখবে না, কিন্তু আপনার থিসিস এবং এমএল মডেল আপনার গভীর মনোযোগ মনে রাখবে।",
      ja: "スマートフォンを置いてください。スクロールした履歴は画面には残りませんが、あなたの集中は論文や機械学習モデルに確かに刻まれます。"
    },
    source: {
      en: "Sensei Life Advice",
      bn: "সেনসেই জীবন উপদেশ",
      ja: "先生の人生訓"
    }
  },
  {
    id: "q6",
    category: "productivity",
    text: {
      en: "Deep work is not a luxury; it is the ultimate differentiator in an addicted world. Elite IELTS and Flutter skills require high-density focus.",
      bn: "গভীর কাজ কোনো বিলাসিতা নয়; এই আসক্ত পৃথিবীতে এটিই নিজেকে আলাদা করার চাবিকাঠি। আইইএলটিএস এবং ফ্লাটার দক্ষতায় এলিট হতে উচ্চ-ঘনত্বের মনোযোগ প্রয়োজন।",
      ja: "ディープ・ワーク（深い集中）は贅沢ではありません。依存にまみれた世界での究極の差別化要因です。優れたIELTSとFlutterスキルは、高密度の集中からのみ生まれます。"
    },
    source: {
      en: "Cal Newport (Inspired)",
      bn: "ক্যাল নিউপোর্ট (অনুপ্রাণিত)",
      ja: "カル・ニューポート（インスパイア）"
    }
  },
  {
    id: "q7",
    category: "discipline",
    text: {
      en: "To become the Boss, you must first master your minutes. A disciplined day is an undefeated day.",
      bn: "বসের আসনে বসতে হলে প্রথমে নিজের প্রতিটা মিনিট আয়ত্ত করতে হবে। একটি সুশৃঙ্খল দিন মানেই একটি অপরাজিত দিন।",
      ja: "『ボス（Boss）』になるためには、まず一分一秒を支配しなければなりません。規律ある一日は、決して敗北することのない一日です。"
    },
    source: {
      en: "Discipline Strategy",
      bn: "ডিসিপ্লিন স্ট্র্যাটেজি",
      ja: "自己規律戦略"
    }
  },
  {
    id: "q8",
    category: "discipline",
    text: {
      en: "Honor your spine. A straight, healthy back supports a high-performance brain. Never skip the 15-minute spinal walk.",
      bn: "নিজের মেরুদণ্ডের সম্মান করুন। একটি সোজা ও সুস্থ পিঠ উচ্চ-দক্ষতাসম্পন্ন মস্তিষ্ককে সচল রাখে। ১৫ মিনিটের মেরুদণ্ডের আরামের হাঁটা কখনো বাদ দেবেন না।",
      ja: "脊椎をいたわりましょう。まっすぐで健康な背筋は、最高の脳パフォーマンスを支えます。15分間の脊椎ケア歩行を決してサボってはいけません。"
    },
    source: {
      en: "Health First Directive",
      bn: "স্বাস্থ্য প্রথম নির্দেশিকা",
      ja: "健康第一の教訓"
    }
  }
];

export const LAYOUT_TRANSLATIONS = {
  en: {
    appTitle: "Boss Elite Scheduler & Optimizer",
    tagline: "High-density productivity & spine preservation tracking",
    profileTitle: "Boss Profile",
    role: "Full-Stack Scholar",
    statsCompleted: "Completed",
    statsWalkTime: "Walk Duration",
    statsSpinalRests: "Spinal Rests",
    btnCreateTask: "New Task Creator",
    currentFocus: "Current Focus",
    noActiveTask: "Digital Detox / Rest Time",
    nextSpineRest: "PLID Spine Recovery Countdown",
    spineRestTime: "Lying rest/exercise sessions are highly crucial.",
    motivationHubTitle: "Deep Motivation Hub",
    spineAlertTitle: "Spine Relaxation Countdown",
    min: "min",
    sec: "sec",
    hoursSpent: "Hours Logged",
    activeProgress: "Daily Sync Progression",
    
    // Tabs
    tabWorkspace: "Workspace Timeline",
    tabAnalytics: "Analytics Matrix",
    tabSensei: "Sensei Vision AI",
    
    // Create task
    createNewItem: "Create Schedule Node",
    timeRange: "Time Interval (e.g. 08:30 AM - 10:30 AM)",
    taskTitle: "Task Objective / Title",
    category: "Category Node",
    btnAdd: "Spawn Schedule Item",
    btnCancel: "Close Overlay",
    
    // Grid item labels
    btnEdit: "Edit inline",
    btnDelete: "Erase",
    btnSave: "Save changes",
    placeholderTitle: "Objective cannot be empty",
    placeholderTime: "Select or write time range",
    
    // Categories
    cat_prayer: "Prayer & Spiritual",
    cat_rest: "Spine Recovery & Rest",
    cat_thesis: "Thesis & ML Training",
    cat_nutrition: "Optimized Nutrition",
    cat_ielts: "IELTS Self-Study",
    cat_flutter: "Flutter Practice",
    
    // Sensei AI panel
    senseiTitle: "Sensei Mentor Terminal",
    senseiSubtitle: "Direct encrypted sync with your Japanese learning guide. Submit files, handwriting, or logs for instant audit.",
    chatPlaceholder: "Ask Sensei about IELTS Speaking, Flutter Custom Painters, or Thesis MLA layouts...",
    btnSend: "Transmit Command",
    fileSelector: "Input visual log (JPG/PNG)",
    mockIndicator: "Local Sensei Engine Active (Fallback)",
    onlineIndicator: "Deep Gemini Core Online",
    clearHistory: "Purge Context Log",

    // Spinal recovery alert
    nextSessionIn: "Next mandatory rest in:",
    restNow: "SPIRE RECOVERY ACTIVE! Lie down or stretch immediately.",
    countdownToNext: "Countdown to Spire Rest",

    // Toast/Alert
    taskCreatedSuccess: "Schedule item successfully integrated.",
    taskDeletedSuccess: "Task removed from schedule logs.",
    taskUpdatedSuccess: "Schedule state successfully committed.",
    
    // Analytics
    activityBreakdown: "Activity Matrix breakdown (Hours Spent)",
    completedTasks: "Completed Schedule Milestones",
    spinalRecoveryStatus: "PLID Spine Health Score",
    criticalAlertCount: "Spinal Rest Warnings Cleared",
    focusTrend: "Focus Velocity",
    thesisTime: "Thesis & ML",
    ieltsTime: "IELTS Study",
    flutterTime: "Flutter Coding",
    nutritionTime: "Nutrition Care",
    prayerTime: "Salah & Spiritual",
    restTime: "Spine & Sleep Rest"
  },
  bn: {
    appTitle: "বস এলিট শিডিউলার ও অপটিমাইজার",
    tagline: "উচ্চ-ঘনত্বের উৎপাদনশীলতা এবং মেরুদণ্ড সুরক্ষা ট্র্যাকিং",
    profileTitle: "বসের প্রোফাইল",
    role: "ফুল-স্ট্যাক স্কলার",
    statsCompleted: "সম্পন্ন কাজ",
    statsWalkTime: "হাঁটার সময়",
    statsSpinalRests: "মেরুদণ্ডের আরাম",
    btnCreateTask: "নতুন কাজ তৈরি করুন",
    currentFocus: "বর্তমান মনোযোগ",
    noActiveTask: "ডিজিটাল ডিটক্স / বিশ্রামের সময়",
    nextSpineRest: "PLID মেরুদণ্ড পুনরুদ্ধার কাউন্টডাউন",
    spineRestTime: "বিছানায় শুয়ে থাকা/ব্যায়াম সেশন অত্যন্ত গুরুত্বপূর্ণ।",
    motivationHubTitle: "গভীর অনুপ্রেরণা হাব",
    spineAlertTitle: "মেরুদণ্ড শিথিলকরণ কাউন্টডাউন",
    min: "মিনিট",
    sec: "সেকেন্ড",
    hoursSpent: "লগ করা সময়",
    activeProgress: "দৈনিক সিঙ্ক অগ্রগতি",
    
    // Tabs
    tabWorkspace: "ওয়ার্কস্পেস টাইমলাইন",
    tabAnalytics: "অ্যানালিটিক্স ম্যাট্রিক্স",
    tabSensei: "সেনসেই ভিশন এআই",
    
    // Create task
    createNewItem: "নতুন কাজের নোড তৈরি করুন",
    timeRange: "সময়কাল (যেমন: 08:30 AM - 10:30 AM)",
    taskTitle: "কাজের উদ্দেশ্য / শিরোনাম",
    category: "ক্যাটাগরি নোড",
    btnAdd: "শিডিউলে যুক্ত করুন",
    btnCancel: "ওভারলে বন্ধ করুন",
    
    // Grid item labels
    btnEdit: "ইনলাইন সম্পাদনা",
    btnDelete: "মুছে ফেলুন",
    btnSave: "পরিবর্তন সংরক্ষণ করুন",
    placeholderTitle: "উদ্দেশ্য খালি রাখা যাবে না",
    placeholderTime: "সময়সীমা নির্বাচন বা লিখুন",
    
    // Categories
    cat_prayer: "প্রার্থনা ও আধ্যাত্মিকতা",
    cat_rest: "মেরুদণ্ড পুনরুদ্ধার ও বিশ্রাম",
    cat_thesis: "থিসিস এবং এমএল প্রশিক্ষণ",
    cat_nutrition: "অনুকূলিত পুষ্টি",
    cat_ielts: "আইইএলটিএস স্ব-শিক্ষা",
    cat_flutter: "ফ্লাটার কোডিং অনুশীলন",
    
    // Sensei AI panel
    senseiTitle: "সেনসেই মেন্টর টার্মিনাল",
    senseiSubtitle: "আপনার জাপানি লার্নিং গাইডের সাথে সরাসরি এনক্রিপ্ট করা সিঙ্ক। তাত্ক্ষণিক নিরীক্ষার জন্য ফাইল, হাতের লেখা বা লগ জমা দিন।",
    chatPlaceholder: "আইইএলটিএস স্পিকিং, ফ্লাটার কাস্টম পেইন্টার বা থিসিস লেআউট সম্পর্কে সেনসেই-কে জিজ্ঞাসা করুন...",
    btnSend: "কমান্ড পাঠান",
    fileSelector: "ভিজ্যুয়াল লগ ইনপুট (JPG/PNG)",
    mockIndicator: "স্থানীয় সেনসেই ইঞ্জিন সক্রিয় (ফলব্যাক)",
    onlineIndicator: "ডিপ জেমিনি কোর অনলাইন",
    clearHistory: "কনটেক্সট লগ মুছুন",

    // Spinal recovery alert
    nextSessionIn: "পরবর্তী বাধ্যতামূলক বিশ্রাম:",
    restNow: "মেরুদণ্ড পুনরুদ্ধার সক্রিয়! অবিলম্বে শুয়ে পড়ুন বা স্ট্রেচিং করুন।",
    countdownToNext: "মেরুদণ্ড বিশ্রামের কাউন্টডাউন",

    // Toast/Alert
    taskCreatedSuccess: "শিডিউল আইটেম সফলভাবে যুক্ত করা হয়েছে।",
    taskDeletedSuccess: "কাজটি শিডিউল লগ থেকে সরানো হয়েছে।",
    taskUpdatedSuccess: "শিডিউল স্টেট সফলভাবে আপডেট করা হয়েছে।",
    
    // Analytics
    activityBreakdown: "কাজের ম্যাট্রিক্স বিশ্লেষণ (ব্যয় করা ঘন্টা)",
    completedTasks: "সম্পন্ন শিডিউল মাইলস্টোন",
    spinalRecoveryStatus: "PLID মেরুদণ্ড স্বাস্থ্য স্কোর",
    criticalAlertCount: "মেরুদণ্ড বিশ্রামের সতর্কতা সম্পন্ন",
    focusTrend: "মনোযোগের গতি",
    thesisTime: "থিসিস ও এমএল",
    ieltsTime: "আইইএলটিএস অধ্যয়ন",
    flutterTime: "ফ্লাটার কোডিং",
    nutritionTime: "পুষ্টি যত্ন",
    prayerTime: "নামাজ ও আধ্যাত্মিক",
    restTime: "মেরুদণ্ড ও ঘুম"
  },
  ja: {
    appTitle: "Bossエリート・スケジューラー＆オプティマイザー",
    tagline: "高密度生産性向上＆脊椎保護トラッキングシステム",
    profileTitle: "Bossのプロファイル",
    role: "フルスタック・研究者",
    statsCompleted: "完了タスク",
    statsWalkTime: "歩行時間",
    statsSpinalRests: "脊椎休息",
    btnCreateTask: "新規タスク生成",
    currentFocus: "現在のフォーカス",
    noActiveTask: "デジタルデトックス / 休息時間",
    nextSpineRest: "PLID脊椎回復カウントダウン",
    spineRestTime: "ベッドでの臥位休息とストレッチは超重要です。",
    motivationHubTitle: "深層モチベーションハブ",
    spineAlertTitle: "脊椎リラクゼーションカウントダウン",
    min: "分",
    sec: "秒",
    hoursSpent: "記録時間",
    activeProgress: "今日の進捗同調率",
    
    // Tabs
    tabWorkspace: "ワークスペース・タイムライン",
    tabAnalytics: "分析マトリックス",
    tabSensei: "先生ビジョンAI",
    
    // Create task
    createNewItem: "スケジュールノード追加",
    timeRange: "時間帯 (例: 08:30 AM - 10:30 AM)",
    taskTitle: "タスクの目標 / タイトル",
    category: "カテゴリー・ノード",
    btnAdd: "スケジュールに追加",
    btnCancel: "オーバーレイを閉じる",
    
    // Grid item labels
    btnEdit: "インライン編集",
    btnDelete: "削除",
    btnSave: "変更を保存",
    placeholderTitle: "目標を入力してください",
    placeholderTime: "時間帯を入力してください",
    
    // Categories
    cat_prayer: "礼拝＆精神性",
    cat_rest: "脊椎回復＆休息",
    cat_thesis: "論文＆機械学習モデル",
    cat_nutrition: "最適化された栄養",
    cat_ielts: "IELTS自主学習",
    cat_flutter: "Flutterコーディング練習",
    
    // Sensei AI panel
    senseiTitle: "先生メンター・ターミナル",
    senseiSubtitle: "専任の日本人メンターとのダイレクト同期。ファイルやノート、学習ログをアップロードして即座に監査します。",
    chatPlaceholder: "IELTSスピーキング、Flutterカスタムペインター、あるいは修士論文のLaTeX構成について先生に質問...",
    btnSend: "コマンド送信",
    fileSelector: "画像ログ入力 (JPG/PNG)",
    mockIndicator: "ローカル先生エンジン作動中（オフライン）",
    onlineIndicator: "Gemini AIコアオンライン",
    clearHistory: "対話ログ消去",

    // Spinal recovery alert
    nextSessionIn: "次の義務的休息まで:",
    restNow: "脊椎リカバリー作動中！直ちに横になるか、ストレッチを行ってください。",
    countdownToNext: "脊椎休息カウントダウン",

    // Toast/Alert
    taskCreatedSuccess: "スケジュール・ノードが正常に統合されました。",
    taskDeletedSuccess: "タスクがスケジュールログから消去されました。",
    taskUpdatedSuccess: "スケジュール状態が正常に更新されました。",
    
    // Analytics
    activityBreakdown: "アクティビティ割合（投資時間）",
    completedTasks: "完了スケジュール指標数",
    spinalRecoveryStatus: "PLID脊椎健康スコア",
    criticalAlertCount: "脊椎休息アラートクリア回数",
    focusTrend: "フォーカス速度",
    thesisTime: "論文とMLモデル",
    ieltsTime: "IELTS学習",
    flutterTime: "Flutter練習",
    nutritionTime: "栄養管理",
    prayerTime: "サラーと精神性",
    restTime: "脊椎休息と睡眠"
  }
};
