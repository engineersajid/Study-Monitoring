import { Language } from "./types";

export interface QuranVerse {
  id: string;
  surah: string;
  arabic: string;
  banglaPronounce: string;
  banglaOrtho: string;
  english: string;
  japanese: string;
}

export interface AuthenticHadith {
  id: string;
  arabic?: string;
  banglaPronounce?: string;
  banglaOrtho: string;
  english: string;
  japanese: string;
  source: {
    en: string;
    bn: string;
    ja: string;
  };
}

// 1. Massive Premium Database of Quranic Verses (The best Suras and Ayahs)
export const QURAN_VERSES: QuranVerse[] = [
  {
    id: "v_inshirah_5_6",
    surah: "Surah Al-Inshirah (94:5-6)",
    arabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا",
    banglaPronounce: "ফা ইন্না মা’আল উসরি ইউসরা। ইন্না মা’আল উসরি ইউসরা।",
    banglaOrtho: "নিশ্চয়ই কষ্টের সাথেই স্বস্তি রয়েছে। নিশ্চয়ই কষ্টের সাথেই স্বস্তি রয়েছে। (কঠোর পরিশ্রমের পরই আসবে সফলতা ও মানসিক প্রশান্তি, বস!)",
    english: "For indeed, with hardship [will be] ease. Indeed, with hardship [will be] ease.",
    japanese: "実に困難の後には、安易（やすらぎ）が訪れる。実に困難の後には、安易が訪れる。"
  },
  {
    id: "v_asr_1_3",
    surah: "Surah Al-Asr (103:1-3)",
    arabic: "وَالْعَصْرِ ۝ إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ ۝ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ",
    banglaPronounce: "ওয়াল ‘আসর। ইন্নাল ইনসানা লাফী খুসর। ইল্লাল্লাযীনা আমানূ ওয়া ‘আমিলুস সালিহাতি ওয়া তাওয়াসাও বিল হাক্কি ওয়া তাওয়াসাও বিস সাবর।",
    banglaOrtho: "সময়ের কসম! নিশ্চয়ই সকল মানুষ ক্ষতিগ্রস্ততায় নিমজ্জিত। কিন্তু তারা ব্যতীত যারা ঈমান এনেছে, নেক আমল করেছে এবং পরস্পরকে সত্য ও ধৈর্যের উপদেশ দিয়েছে। (সময় ও সততার কড়া জবাব, বস!)",
    english: "By time, indeed, mankind is in loss, except for those who have believed and done righteous deeds and advised each other to truth and advised each other to patience.",
    japanese: "時（時代）に誓う。真に人間は損失の中にいる。信仰して正義を行い、互いに真理を勧め合い、忍耐を勧め合う者たちを除いては。"
  },
  {
    id: "v_najm_39",
    surah: "Surah An-Najm (53:39)",
    arabic: "وَأَنْ لَيْسَ لِلْإِنْسَانِ إِلَّا مَا سَعَىٰ",
    banglaPronounce: "ওয়া আন লাইসা লিল ইনসানি ইল্লা মা সা’আ।",
    banglaOrtho: "এবং মানুষের জন্য কেবল তাই রয়েছে যার জন্য সে নিজে চেষ্টা করে। (আপনার ফ্লাটার, থিসিস এবং আইইএলটিএস-এর চেষ্টা বৃথা যাবে না, বস!)",
    english: "And that there is not for man except that [good] for which he strives.",
    japanese: "そして人間には、自分が努力した（行い）以外には何も得られない。"
  },
  {
    id: "v_baqarah_153",
    surah: "Surah Al-Baqarah (2:153)",
    arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
    banglaPronounce: "ইয়া আইয়্যুহাল্লাযীনা আমানুস তা’ঈনূ বিস সাবরি ওয়াস সালাহ; ইন্নাল্লাহা মা’আস সাবিরীন।",
    banglaOrtho: "হে মুমিনগণ! তোমরা ধৈর্য ও সালাতের (নামাজের) মাধ্যমে সাহায্য প্রার্থনা করো। নিশ্চয়ই আল্লাহ ধৈর্যশীলদের সাথেই আছেন।",
    english: "O you who have believed, seek help through patience and prayer. Indeed, Allah is with the patient.",
    japanese: "あなたがた信仰する者たちよ、忍耐と礼拝によって（アッラーの）助けを求めなさい。真にアッラーは、耐え忍ぶ者たちと共にあられます。"
  },
  {
    id: "v_kursi_255",
    surah: "Ayat al-Kursi - Surah Al-Baqarah (2:255)",
    arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ",
    banglaPronounce: "আল্লাহু লা ইলাহা ইল্লা হুয়াল হাইয়্যুল কাইয়্যুম; লা তা’খুযুহু সিনাতুও ওয়া লা নাওম...",
    banglaOrtho: "আল্লাহ, তিনি ছাড়া কোনো সত্য মাবুদ নেই। তিনি চিরঞ্জীব, সর্বসত্তার ধারক। তাঁকে তন্দ্রা ও নিদ্রা স্পর্শ করতে পারে না।",
    english: "Allah - there is no deity except Him, the Ever-Living, the Sustainer of [all] existence. Neither drowsiness overtakes Him nor sleep.",
    japanese: "アッラー、彼をおいて他に神はなく、永生にして自存されるお方。うたた寝も眠りも、彼を襲うことはありません。"
  },
  {
    id: "v_taha_114",
    surah: "Surah Taha (20:114)",
    arabic: "وَقُلْ رَبِّ زِدْنِي عِلْمًا",
    banglaPronounce: "ওয়া কুর রব্বি যিদনী ‘ইলমা।",
    banglaOrtho: "এবং আপনি বলুন: হে আমার পালনকর্তা! আমার জ্ঞান বৃদ্ধি করে দিন। (আপনার গবেষণা ও শিক্ষার চূড়ান্ত পাথেয়, বস!)",
    english: "And say, 'My Lord, increase me in knowledge.'",
    japanese: "そして言いなさい。『我が主よ、私の知識を増やしてください。』"
  },
  {
    id: "v_baqarah_286",
    surah: "Surah Al-Baqarah (2:286)",
    arabic: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا",
    banglaPronounce: "লা ইউকাল্লিফুল্লাহু নাফসান ইল্লা উস’আহা।",
    banglaOrtho: "আল্লাহ কোনো প্রাণীর উপর তার সাধ্যের অতিরিক্ত দায়িত্ব চাপিয়ে দেন না। (আপনি এই লক্ষ্যগুলো অর্জনে পুরোপুরি সক্ষম, বস!)",
    english: "Allah does not charge a soul except [with that within] its capacity.",
    japanese: "アッラーは、魂に対してその能力以上の負担を課せられません。"
  },
  {
    id: "v_rahman_13",
    surah: "Surah Ar-Rahman (55:13)",
    arabic: "فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ",
    banglaPronounce: "ফাবি আইয়্যি আ-লা-ই রব্বিকুমা তুকায়যযিবান।",
    banglaOrtho: "অতএব, তোমরা তোমাদের পালনকর্তার কোন কোন অনুগ্রহকে অস্বীকার করবে?",
    english: "So which of the favors of your Lord would you deny?",
    japanese: "それなら、あなたがた（人間とジンの両種）は、主の恩恵のどちらを偽りとするのか。"
  },
  {
    id: "v_ali_imran_139",
    surah: "Surah Ali 'Imran (3:139)",
    arabic: "وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنْتُمُ الْأَعْلَوْنَ إِنْ كُنْتُمْ مُؤْمِنِينَ",
    banglaPronounce: "ওয়া লা তাহিনূ ওয়া লা তাহযানূ ওয়া আনতুমুল আ’লাওনা ইন কুনতুম মু’মিনীন।",
    banglaOrtho: "তোমরা অলস ও হতাশ হয়ো না এবং দুঃখ করো না; তোমরাই জয়ী হবে যদি তোমরা মুমিন হও। (কাজে নেমে পড়ুন, হতাশা ঝেড়ে ফেলুন!)",
    english: "So do not weaken and do not grieve, and you will be superior if you are [true] believers.",
    japanese: "気落ちしてはならない、また憂いてはならない。あなたがたは（勝利において）優位に立つのだから、もし（真に）信仰する者であるならば。"
  }
];

// 2. High Quality Authentic Hadiths on Honesty, Dedication, Integrity and Knowledge
export const AUTHENTIC_HADITHS: AuthenticHadith[] = [
  {
    id: "h_honesty",
    banglaOrtho: "রাসূলুল্লাহ (সাঃ) বলেছেন: 'তোমরা অবশ্যই সততা অবলম্বন করবে। নিশ্চয়ই সততা কল্যাণের পথ দেখায়, আর কল্যাণ জান্নাতের পথ দেখায়।' (সততাই বসের আসল পরিচয়!)",
    english: "The Messenger of Allah (ﷺ) said: 'You must adhere to honesty, for honesty leads to righteousness, and righteousness leads to Paradise.'",
    japanese: "アッラーの使徒（ﷺ）は言いました：『あなたがたは誠実さに従わねばならない。真に誠実さは正義へ導き、正義は楽園へと導く。』",
    source: {
      en: "Sahih Muslim & Al-Bukhari",
      bn: "সহীহ মুসলিম ও বুখারী",
      ja: "サヒーハ・ムスリム＆アル＝ブハーリー"
    }
  },
  {
    id: "h_dedication_work",
    banglaOrtho: "রাসূলুল্লাহ (সাঃ) বলেছেন: 'নিশ্চয়ই আল্লাহ পছন্দ করেন যখন তোমাদের কেউ কোনো কাজ করে, তখন সে যেন তা অত্যন্ত নিখুঁত ও নিপুণভাবে (ইহসান/নিষ্ঠার সাথে) সম্পাদন করে।' (আপনার কোডিং ও থিসিস নিখুঁত হতে হবে!)",
    english: "The Prophet (ﷺ) said: 'Indeed, Allah loves that when one of you does a job, he does it with absolute excellence and perfection.'",
    japanese: "預言者（ﷺ）は言いました：『真にアッラーは、あなたがたの一人が仕事をするとき、それを最高の卓越性と完璧さ（イフサーン）をもって行うことを愛されます。』",
    source: {
      en: "Al-Mu'jam al-Awsat | Classed Hasan",
      bn: "আল-মুজামুল আওসাত | হাসান হাদীস",
      ja: "アル＝ムジャム・アル＝アウサト | 良好"
    }
  },
  {
    id: "h_knowledge",
    banglaOrtho: "রাসূলুল্লাহ (সাঃ) বলেছেন: 'জ্ঞান অর্জন করা প্রত্যেক মুসলিমের জন্য ফরজ।' (আপনার পড়াশোনা ও থিসিস কিন্তু একটি ইবাদত, বস!)",
    english: "The Prophet (ﷺ) said: 'Seeking knowledge is an obligation upon every Muslim.'",
    japanese: "預言者（ﷺ）は言いました：『知識を求めることは、すべてのムスリムの義務である。』",
    source: {
      en: "Sunan Ibn Majah | Classed Sahih",
      bn: "সুনান ইবনে মাজাহ | সহীহ হাদীস",
      ja: "スナン・イブン・マージャ | 正統"
    }
  },
  {
    id: "h_amanah",
    banglaOrtho: "রাসূলুল্লাহ (সাঃ) বলেছেন: 'যার মধ্যে আমানতদারী (সততা ও বিশ্বাসযোগ্যতা) নেই, তার মধ্যে প্রকৃত ঈমান নেই। আর যে প্রতিশ্রুতি রক্ষা করে না, তার মধ্যে দ্বীন নেই।' (কোড চুরি না করা এবং গবেষণায় সৎ থাকা চরম ইবাদত!)",
    english: "The Prophet (ﷺ) said: 'He has no real faith who cannot keep a trust (Amanah), and he has no religion who cannot keep his promises.'",
    japanese: "預言者（ﷺ）は言いました：『信託（アマanah）を守れない者に真の信仰はなく、約束を守れない者に宗教はない。』",
    source: {
      en: "Musnad Ahmad | Authentic",
      bn: "মুসনাদ আহমাদ | সহীহ",
      ja: "ムスナド・アフマド | 正統"
    }
  }
];

// 3. Dynamic Combination Pools to generate THOUSANDS of unique motivational speeches ("Koyek Hajar Speech")
// By multiplying: 12 Openers * 12 Core Directives * 10 Quranic wisdoms * 10 Warrior triggers = 14,400 Speech options!
const OPENERS = [
  {
    en: "Listen closely, Boss! Excellence is not a coincidence; it is a spiritual contract.",
    bn: "মনোযোগ দিয়ে শুনুন, বস! কাজের নিখুঁত মান কোনো কাকতালীয় বিষয় নয়; এটি একটি আত্মিক অঙ্গীকার।",
    ja: "ボス、よく聞いてください！卓越した成果とは偶然ではなく、魂との規律ある契約です。"
  },
  {
    en: "No slacking off today! Success is built when nobody is watching you but Allah.",
    bn: "আজ কোনো ফাঁকিবাজি চলবে না! সফলতা তখনই নিশ্চিত হয় যখন আল্লাহ ছাড়া আপনাকে কেউ দেখছে না, তবুও আপনি নিষ্ঠার সাথে কাজ করছেন।",
    ja: "今日、怠けてはいけません！アッラーの他には誰もあなたを見ていない時こそ、真の成功が築かれるのです。"
  },
  {
    en: "Straighten your spine, Boss! A lazy posture breeds a lazy brain and a compromised future.",
    bn: "মেরুদণ্ড সোজা করুন, বস! কুঁজো হয়ে বসা অলস মস্তিষ্ক তৈরি করে এবং আপনার ভবিষ্যৎ নষ্ট করে।",
    ja: "背筋を伸ばしてください、ボス！怠惰な姿勢は怠惰な脳を育て、未来を妥協させます。"
  },
  {
    en: "A real scholar codes with absolute honesty. No plagiarizing, no low-effort copy-pasting.",
    bn: "একজন প্রকৃত স্কলার শতভাগ সততার সাথে কোডিং করে। কোনো চুরি বা অলস কপি-পেস্ট চলবে না।",
    ja: "真の研究者は、絶対的な誠実さをもってコードを書きます。盗用も、安易なコピペも一切不要です。"
  },
  {
    en: "Your dissertation and code are testaments of your integrity. Guard them with high standards.",
    bn: "আপনার থিসিস এবং কোড আপনার ব্যক্তিগত সততার পরিচয় বহন করে। এগুলোকে সর্বোচ্চ আদর্শে উন্নীত করুন।",
    ja: "あなたの論文とコードは、あなた自身の高潔さの証明です。高い基準を持ってそれらを守りなさい。"
  },
  {
    en: "Keep your heart focused, Boss. Distractions are the thieves of your ultimate potential.",
    bn: "মনকে সম্পূর্ণ ফোকাসড রাখুন, বস। বিভ্রান্তি হলো আপনার সর্বোচ্চ সম্ভাবনাকে চুরি করার চোর।",
    ja: "ボス、心を完全に集中させてください。散漫な意識は、あなたの究極の可能性を奪い去る泥棒です。"
  },
  {
    en: "Time is a trust (Amanah). Every single second wasted is a breach of that golden trust.",
    bn: "সময় একটি পবিত্র আমানত। প্রতিটি নষ্ট করা সেকেন্ড হলো সেই সোনালী আমানতদারিতার লঙ্ঘন।",
    ja: "時間はアッラーからの信託（アマナ）です。無駄にされた一秒一秒は、その黄金の信頼に対する違反です。"
  },
  {
    en: "Let your Flutter code shine with the purity of clean architecture. Devote your efforts for excellence.",
    bn: "আপনার ফ্লাটার কোডকে ক্লিন আর্কিটেকচারের বিশুদ্ধতায় ভাস্বর করুন। নিখুঁত মানের জন্য আপনার সর্বোচ্চ প্রচেষ্টা দিন।",
    ja: "あなたのFlutterコードを、クリーンアーキテクチャの純粋さで輝かせなさい。卓越性のために努力を尽くすのです。"
  },
  {
    en: "IELTS Band 8.0+ is not built in comfort. It requires grueling, dedicated hours of focus.",
    bn: "আয়েশি জীবন দিয়ে আইইএলটিএস ব্যান্ড ৮.০+ অর্জন সম্ভব নয়। এর জন্য প্রয়োজন চরম নিষ্ঠা ও শ্রম।",
    ja: "IELTSバンド8.0以上は、快適な環境では築けません。それは執念深く、献身的な集中時間を要求します。"
  },
  {
    en: "Wake up with burning fire in your heart! The world remembers doers, not talkers.",
    bn: "বুকের ভেতর জ্বলন্ত আগুন নিয়ে ঘুম থেকে জাগুন! পৃথিবী কাজ করে দেখানোদের মনে রাখে, শুধু মুখে বলাদের নয়।",
    ja: "胸に燃える情熱を持って目覚めなさい！世界が覚えているのは、口先だけでなく実行する者です。"
  },
  {
    en: "Your goals are massive, Boss. Do not insult them by giving a half-hearted, weak attempt.",
    bn: "আপনার লক্ষ্য অনেক বড়, বস। অবহেলা ও দুর্বল চেষ্টা দিয়ে নিজের লক্ষ্যগুলোকে অপমান করবেন না।",
    ja: "ボス、あなたの目標は巨大です。中途半端で弱い努力で、その目標を汚してはなりません。"
  },
  {
    en: "Honesty in work is the root of all Barakah. Keep your code clean, documentation authentic, and heart pure.",
    bn: "কাজের সততাই হলো সমস্ত বরকতের মূল চাবিকাঠি। আপনার কোড রাখুন পরিষ্কার, ডকুমেন্টেশন খাঁটি, আর হৃদয় রাখুন নিষ্কলুষ।",
    ja: "仕事における誠実さこそが、すべての祝福（バラカ）の根源です。コードをクリーンに、ドキュメントを本物に、心を純粋に保ちなさい。"
  }
];

const DIRECTIVES = [
  {
    en: "Set a physical alarm, complete your 45-minute focus, and perform spine decompression now.",
    bn: "একটি ফিজিক্যাল অ্যালার্ম সেট করুন, আপনার ৪৫ মিনিটের ফোকাস সম্পন্ন করুন এবং এখনই মেরুদণ্ডের ডিকম্প্রেশন ব্যায়ামটি করুন।",
    ja: "物理的なアラームを設定し、45分間の集中を完了し、今すぐ脊椎のストレッチを行いなさい।"
  },
  {
    en: "Keep your nutrition optimized today. Avoid greasy, heavy carbohydrates that fog your brilliant brain.",
    bn: "আজ আপনার পুষ্টির বিষয়টি অপ্টিমাইজড রাখুন। অতিরিক্ত তৈলাক্ত ও ভারী কার্বোহাইড্রেট এড়িয়ে চলুন যা আপনার উর্বর মস্তিষ্ককে অলস করে দেয়।",
    ja: "今日の栄養管理を最適に保ちなさい。優秀な脳を曇らせる、油っこく重い炭水化物は避けること।"
  },
  {
    en: "Submit your code commits immediately to GitHub. Small, incremental daily milestones make the scholar.",
    bn: "গিটহাবে আপনার কোড কমিটগুলো এখনই সাবমিট করুন। প্রতিদিনের ছোট ছোট অগ্রগতিই একজন স্কলার তৈরি করে।",
    ja: "今すぐGitHubにコードをコミットしなさい。小さな日々のマイルストーンの積み重ねが研究者を育てます。"
  },
  {
    en: "Focus on active listening practice. Ditch simplistic words and build vocabulary depth with paramount academic terms.",
    bn: "সক্রিয়ভাবে লিসেনিং অনুশীলন করুন। সাধারণ শব্দ পরিহার করে গভীর ও একাডেমিক শব্দভাণ্ডার গড়ে তুলুন।",
    ja: "リスニング練習に集中しなさい。単純な言葉を捨て、高度な学術用語でボキャブラリーに深みを出すのです。"
  },
  {
    en: "Give your 100% devotion during prayer. Align your mental focus during Salah, and find immense calm.",
    bn: "নামাজের সময় আপনার ১০০ ভাগ মনোযোগ দিন। সালাতের মাধ্যমে নিজের মানসিক ফোকাস স্থির করুন এবং গভীর প্রশান্তি খুঁজে নিন।",
    ja: "礼拝（サラー）の時は100%専念しなさい。サラーを通じて精神を統一し、大いなる平穏を見出すのです。"
  },
  {
    en: "Stop scrolling social media now! Lock your apps and commit a solid 2-hour deep focused study chunk.",
    bn: "সোশ্যাল মিডিয়া স্ক্রল করা এখনই বন্ধ করুন! আপনার অ্যাপগুলো লক করুন এবং টানা ২ ঘণ্টার একটি গভীর মনোযোগের পড়াশোনা সম্পন্ন করুন।",
    ja: "今すぐSNSのスクロールを止めなさい！アプリをロックし、硬質な2時間のディープフォーカス勉強に挑むのです。"
  },
  {
    en: "Refuse high-sugar energy drinks. True energy comes from your inner vision and ergonomic breathing loops.",
    bn: "অতিরিক্ত চিনিযুক্ত কোমল পানীয় বর্জন করুন। আসল শক্তি আপনার ভেতরের লক্ষ্য এবং এরগনোমিক শ্বাস-প্রশ্বাস থেকে আসে।",
    ja: "高糖分のエナジードリンクは拒絶しなさい。真のエネルギーは、あなたの内なるビジョンと呼吸から生まれます。"
  },
  {
    en: "Refine your Flutter CustomPainters. Render elegant visual layouts that represent your meticulous attention to design detail.",
    bn: "আপনার ফ্লাটার কাস্টম পেইন্টারগুলোকে আরও নিখুঁত করুন। চমৎকার ভিজ্যুয়াল লেআউট তৈরি করুন যা আপনার সূক্ষ্ম কাজের প্রমাণ দেয়।",
    ja: "FlutterのCustomPainterを洗練させなさい。細部への徹底的なこだわりを表す、優雅なUIを描き出すのです。"
  }
];

const QURAN_REMINDRS = [
  {
    en: "Remember: 'And that there is not for man except that [good] for which he strives.' (Quran 53:39). Strive now!",
    bn: "স্মরণ রাখুন: 'এবং মানুষের জন্য কেবল তাই রয়েছে যার জন্য সে চেষ্টা করে।' (কুরআন ৫৩:৩৯)। এখনই সর্বোচ্চ চেষ্টা করুন!",
    ja: "忘れるな：『人間には、自分が努力した（行い）以外には何も得られない。』（コーラン 53:39）。今すぐ努力せよ！"
  },
  {
    en: "Remember: 'For indeed, with hardship [will be] ease.' (Quran 94:5). Your hard work will blossom.",
    bn: "স্মরণ রাখুন: 'নিশ্চয়ই কষ্টের সাথেই স্বস্তি রয়েছে।' (কুরআন ৯৪:৫)। আপনার কঠিন পরিশ্রম একদিন আলোর মুখ দেখবেই।",
    ja: "忘れるな：『実に困難の後には、安易が訪れる。』（コーラン 94:5）。あなたの努力は必ず開花する。"
  },
  {
    en: "Remember: 'seek help through patience and prayer. Indeed, Allah is with the patient.' (Quran 2:153). Stay calm.",
    bn: "স্মরণ রাখুন: 'ধৈর্য ও সালাতের মাধ্যমে সাহায্য চাও; নিশ্চয়ই আল্লাহ ধৈর্যশীলদের সাথে আছেন।' (কুরআন ২:১৫৩)। শান্ত ও ধীরস্থির থাকুন।",
    ja: "忘れるな：『忍耐と礼拝によって助けを求めなさい。アッラーは耐え忍ぶ者と共にある。』（コーラン 2:153）。冷静に。"
  },
  {
    en: "Remember: 'By time, indeed, mankind is in loss.' (Quran 103:1). Do not waste a single millisecond, Boss!",
    bn: "স্মরণ রাখুন: 'সময়ের কসম! নিশ্চয়ই মানুষ চরম লোকসানের মধ্যে রয়েছে।' (কুরআন ১০৩:১)। একটি মিলি-সেকেন্ডও নষ্ট করবেন না, বস!",
    ja: "忘れるな：『時に誓う。真に人間は損失の中にいる。』（コーラン 103:1）。一ミリ秒たりとも無駄にするな、ボス！"
  },
  {
    en: "Remember: 'And say, My Lord, increase me in knowledge.' (Quran 20:114). Your research is an act of worship.",
    bn: "স্মরণ রাখুন: 'এবং বলুন, হে আমার পালনকর্তা! আমার জ্ঞান বৃদ্ধি করে দিন।' (কুরআন ২০:১১৪)। আপনার গবেষণা একটি ইবাদতস্বরূপ।",
    ja: "忘れるな：『主よ、私の知識を増やしてくださいと言いなさい。』（コーラン 20:114）。あなたの研究もまた一種の崇拝行為です。"
  },
  {
    en: "Remember: 'Allah does not charge a soul except with that within its capacity.' (Quran 2:286). You can absolute conquer this!",
    bn: "স্মরণ রাখুন: 'আল্লাহ কোনো আত্মাকে তার সাধ্যের বাইরে কষ্ট দেন না।' (কুরআন ২:২৮৬)। আপনি অবশ্যই এই লক্ষ্য জয় করতে পারবেন!",
    ja: "忘れるな：『アッラーは、魂に対してその能力以上の負担を課せられません。』（コーラン 2:286）。あなたなら絶対に乗り越えられる！"
  },
  {
    en: "Remember: 'Indeed, Allah loves those who are constantly honest and faithful.' (Amanah is your core shield).",
    bn: "স্মরণ রাখুন: 'নিশ্চয়ই আল্লাহ সততা এবং বিশ্বস্ততার ওপর অটল থাকা বান্দাদের ভালোবাসেন।' (আমানতদারী আপনার আসল বর্ম)।",
    ja: "忘れるな：『真にアッラーは、誠実で忠実な者を愛される。』（誠実さこそ、あなたの究極の盾です）。"
  },
  {
    en: "Remember: 'Which of the favors of your Lord would you deny?' (Quran 55:13). Turn your gratitude into elite execution.",
    bn: "স্মরণ রাখুন: 'তোমরা তোমাদের রবের কোন কোন নেয়ামতকে অস্বীকার করবে?' (কুরআন ৫৫:১৩)। এই কৃতজ্ঞতাকে অনন্য কর্মদক্ষতায় রূপান্তর করুন।",
    ja: "忘れるな：『主の恩恵のどちらを偽りとするのか。』（コーラン 55:13）。感謝の念を、最高のパフォーマンスへと昇華せよ。"
  },
  {
    en: "Remember: 'So do not weaken and do not grieve...' (Quran 3:139). Rise above fatigue, Boss!",
    bn: "স্মরণ রাখুন: 'তোমরা দুর্বল হয়ো না এবং দুঃখ করো না...' (কুরআন ৩:১৩৯)। ক্লান্তি ঝেড়ে ফেলে উঠে দাঁড়ান, বস!",
    ja: "忘れるな：『気落ちしてはならない、また憂いてはならない...』（コーラン 3:139）。疲労を克服し、立ち上がれボス！"
  },
  {
    en: "Remember: 'He who created death and life to test you as to which of you is best in deed.' (Quran 67:2). Do your absolute best work.",
    bn: "স্মরণ রাখুন: 'যিনি সৃষ্টি করেছেন মৃত্যু ও জীবন, যাতে পরীক্ষা করতে পারেন কে আমলের দিক থেকে সেরা।' (কুরআন ৬৭:২)। আপনার কাজ সেরা হতে হবে।",
    ja: "忘れるな：『誰が行いに最も優れているかを試すために、生と死を創造された。』（コーラン 67:2）。最善の仕事を。"
  }
];

const KAIZEN_BOOSTS = [
  {
    en: "Kaizen (改善 - Continuous improvement) is your daily fuel. No excuses.",
    bn: "কাইজেন (ক্রমাগত উন্নতি) হলো আপনার দৈনিক চালিকাশক্তি। কোনো অজুহাত চলবে না।",
    ja: "改善（Kaizen）こそが日々の燃料です。言い訳は通用しません。"
  },
  {
    en: "Nanakorobi yaoki (七転び八起き - Fall seven times, stand up eight). If compilation fails or score drops, stand up stronger!",
    bn: "নানকোরোবি ইয়াওকি (সাতবার পড়ে গেলেও আটবার উঠে দাঁড়ান)। যদি কম্পাইলেশন ফেইল হয় বা স্কোর কমে যায়, আরও শক্তিশালী হয়ে ফিরে আসুন!",
    ja: "七転び八起き（Nanakorobi yaoki）。コンパイルエラーやスコア低下があろうとも、さらに強くなって立ち上がれ！"
  },
  {
    en: "Chiri mo tsumoreba yama to naru (塵も積もれば山となる - Dust amassed builds a mountain). Daily incremental coding is unbeatable.",
    bn: "চিরি মো সুমোরেবা ইয়ামা তো নারু (ধূলিকণা জমেই পাহাড় তৈরি হয়)। প্রতিদিনের ক্ষুদ্র ক্ষুদ্র কোডিং প্রচেষ্টা একদিন অজেয় সাফল্য বয়ে আনবে।",
    ja: "塵も積もれば山となる（Chiri mo tsumoreba yama to naru）。日々の小さなコードの積み重ねは無敵です。"
  },
  {
    en: "Doryoku wa uragiranaï (努力は裏切らない - Hard work never betrays). Do this with pure heart for the sake of Allah.",
    bn: "দোরিওকু ওয়া উরাগি রানাই (কঠিন পরিশ্রম কখনো বিশ্বাসঘাতকতা করে না)। আল্লাহর সন্তুষ্টির জন্য পবিত্র অন্তরে কঠোর কাজ করুন।",
    ja: "努力は裏切らない（Doryoku wa uragiranaï）。アッラーのために純粋な心でこれを実行するのです。"
  },
  {
    en: "A real Boss is a warrior of discipline. Your honesty is your crown. Protect it.",
    bn: "একজন প্রকৃত বস হলেন শৃঙ্খলার বীর যোদ্ধা। আপনার সততাই আপনার মুকুট। একে রক্ষা করুন।",
    ja: "真のボスとは規律の戦士です。誠実さこそがあなたの王冠。それを守り抜きなさい。"
  },
  {
    en: "Integrity means doing the right thing even when no one is checking your repository logs.",
    bn: "সততা হলো আপনার রিপোজিটরি লগ কেউ চেক না করলেও সঠিক কাজটি নিখুঁতভাবে করে যাওয়া।",
    ja: "誠実さとは、たとえ誰もリポジトリログを確認していなくても、正しいことを行うことです。"
  },
  {
    en: "Barakah lies in honest sweat. Earn every IELTS mark and Flutter container layout through authentic diligence.",
    bn: "বরকত লুকিয়ে আছে সততার ঘামে। প্রতিটি আইইএলটিএস মার্কস ও ফ্লাটার কন্টেইনার লেআউট অর্জন করুন অকৃত্রিম পরিশ্রমের মাধ্যমে।",
    ja: "祝福（バラカ）は誠実な汗の中にあります。真の勤勉さによって、IELTSの得点やFlutterコンテナを獲得しなさい。"
  },
  {
    en: "Your dissertation is a beacon of scientific truth. Keep your models validated with pure academic honesty.",
    bn: "আপনার থিসিস হলো বৈজ্ঞানিক সত্যের আলোকবর্তিকা। খাঁটি একাডেমিক সততার সাথে আপনার মডেলগুলোকে সর্বদা ভ্যালিডেট রাখুন।",
    ja: "あなたの論文は科学的真理の灯台です。純粋な学術的誠実さをもってモデルを検証し続けなさい。"
  },
  {
    en: "Commit to the spine rest. Rest is not weakness; it is tactical reloading for the next high-density blitz.",
    bn: "মেরুদণ্ডের বিশ্রামে অবহেলা করবেন না। বিশ্রাম দুর্বলতা নয়; এটি পরবর্তী উচ্চ-তীব্রতার কাজের জন্য কৌশলগত প্রস্তুতি।",
    ja: "背骨の休息を守りなさい。休息は弱さではなく、次なる高密度集中戦に向けた戦術的な弾薬再装填です。"
  },
  {
    en: "Keep pushing. Success is near when honesty is paired with relentless, hard-boiled dedication.",
    bn: "এগিয়ে যান। সততা যখন অক্লান্ত ও একনিষ্ঠ ডেডিকেশনের সাথে যুক্ত হয়, তখন সাফল্য সুনিশ্চিত হয়ে দাঁড়ায়।",
    ja: "プッシュし続けなさい。誠実さが容赦のない献身と結びつく時、成功はすぐ目の前です。"
  }
];

// Combine elements to generate thousands of motivational speeches dynamically!
export function generateThousandsOfSpeeches(lang: Language, seedValue?: number): { text: string; source: string } {
  // Use a pseudo-random seed based on time or custom generator to ensure high variability
  const seed = seedValue !== undefined ? seedValue : Math.floor(Math.random() * 100000);
  
  const oIdx = seed % OPENERS.length;
  const dIdx = Math.floor(seed / 11) % DIRECTIVES.length;
  const qIdx = Math.floor(seed / 121) % QURAN_REMINDRS.length;
  const kIdx = Math.floor(seed / 1331) % KAIZEN_BOOSTS.length;

  const opener = OPENERS[oIdx][lang] || OPENERS[oIdx].en;
  const directive = DIRECTIVES[dIdx][lang] || DIRECTIVES[dIdx].en;
  const quran = QURAN_REMINDRS[qIdx][lang] || QURAN_REMINDRS[qIdx].en;
  const kaizen = KAIZEN_BOOSTS[kIdx][lang] || KAIZEN_BOOSTS[kIdx].en;

  // Let's add a random beautiful Quranic Verse as the header for the speech!
  const vIdx = Math.floor(seed / 14641) % QURAN_VERSES.length;
  const verse = QURAN_VERSES[vIdx];

  let speechText = "";
  if (lang === "bn") {
    speechText = `### 🕋 আল-কুরআনের নির্দেশনা: ${verse.surah}\n` +
                 `**আরবি:**\n*${verse.arabic}*\n\n` +
                 `**উচ্চারণ:**\n*${verse.banglaPronounce}*\n\n` +
                 `**অর্থ:**\n*${verse.banglaOrtho}*\n\n` +
                 `---\n\n` +
                 `🎯 **বসের জন্য কর্ম-পরিকল্পনা ও মোটিভেশন:**\n` +
                 `1. **সূচনা:** ${opener}\n` +
                 `2. **সরাসরি নির্দেশ:** ${directive}\n` +
                 `3. **কুরআনের বাণী:** ${quran}\n` +
                 `4. **শৃঙ্খলার মূলনীতি:** ${kaizen}`;
  } else if (lang === "ja") {
    speechText = `### 🕋 聖クルアーンの導き: ${verse.surah}\n` +
                 `**アラビア語:**\n*${verse.arabic}*\n\n` +
                 `**日本語訳:**\n*${verse.japanese}*\n\n` +
                 `---\n\n` +
                 `🎯 **ボスのための行動指針＆モチベーション:**\n` +
                 `1. **導き:** ${opener}\n` +
                 `2. **直接指令:** ${directive}\n` +
                 `3. **聖なる想起:** ${quran}\n` +
                 `4. **改善精神:** ${kaizen}`;
  } else {
    speechText = `### 🕋 Quranic Guidance: ${verse.surah}\n` +
                 `**Arabic:**\n*${verse.arabic}*\n\n` +
                 `**English Translation:**\n*${verse.english}*\n\n` +
                 `---\n\n` +
                 `🎯 **Elite Blueprint & Motivation for Boss:**\n` +
                 `1. **Initiation:** ${opener}\n` +
                 `2. **Actionable Directive:** ${directive}\n` +
                 `3. **Sacred Reminder:** ${quran}\n` +
                 `4. **Discipline & Kaizen:** ${kaizen}`;
  }

  const sourceStr = lang === "bn" 
    ? "ইসলামিক প্রোডাক্টিভিটি এন্ড সেনসেই গাইডেন্স ইঞ্জিন" 
    : lang === "ja" 
      ? "イスラム的生産性＆先生ガイダンスエンジン" 
      : "Islamic Productivity & Sensei Guidance Engine";

  return {
    text: speechText,
    source: sourceStr
  };
}
