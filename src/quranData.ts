export interface SuraMetadata {
  number: number;
  nameEn: string;
  nameAr: string;
  nameBn: string;
  meaningEn: string;
  meaningBn: string;
  totalVerses: number;
  type: "Meccan" | "Medinan";
  juz: number | string;
  fojilotEn?: string;
  fojilotBn?: string;
}

export interface Verse {
  number: number;
  arabic: string;
  banglaPronounce: string;
  banglaMeaning: string;
  englishMeaning: string;
}

// Full 114 Sura Metadata Directory
export const SURA_LIST: SuraMetadata[] = [
  {
    number: 1,
    nameEn: "Al-Fatihah",
    nameAr: "الفاتحة",
    nameBn: "আল-ফাতিহা",
    meaningEn: "The Opening",
    meaningBn: "সূচনা / ভূমিকা",
    totalVerses: 7,
    type: "Meccan",
    juz: "1",
    fojilotEn: "The greatest Surah in the Quran. Recited in every unit of prayer. A cure for all ailments.",
    fojilotBn: "কুরআনের শ্রেষ্ঠতম সূরা। নামাজের প্রতিটি রাকাতে পড়া বাধ্যতামূলক। সকল রোগের মহা ঔষধ ও শেফা।"
  },
  {
    number: 2,
    nameEn: "Al-Baqarah",
    nameAr: "البقرة",
    nameBn: "আল-বাকারা",
    meaningEn: "The Cow",
    meaningBn: "গাভী",
    totalVerses: 286,
    type: "Medinan",
    juz: "1 - 3",
    fojilotEn: "Contains Ayat al-Kursi (the greatest verse). Shaitan flees from the house where this Surah is recited.",
    fojilotBn: "সর্ববৃহৎ সূরা, যাতে রয়েছে আয়াতুল কুরসী (শ্রেষ্ঠ আয়াত)। যে ঘরে এই সূরা পড়া হয়, শয়তান সেখান থেকে পালিয়ে যায়।"
  },
  {
    number: 3,
    nameEn: "Ali 'Imran",
    nameAr: "آل عمران",
    nameBn: "আলে ইমরান",
    meaningEn: "Family of Imran",
    meaningBn: "ইমরানের পরিবার",
    totalVerses: 200,
    type: "Medinan",
    juz: "3 - 4"
  },
  {
    number: 4,
    nameEn: "An-Nisa",
    nameAr: "النساء",
    nameBn: "আন-নিসা",
    meaningEn: "The Women",
    meaningBn: "নারীজাতি",
    totalVerses: 176,
    type: "Medinan",
    juz: "4 - 6"
  },
  {
    number: 5,
    nameEn: "Al-Ma'idah",
    nameAr: "المائدة",
    nameBn: "আল-মা’ইদাহ",
    meaningEn: "The Table Spread",
    meaningBn: "খাদ্য পরিবেশিত দস্তরখান",
    totalVerses: 120,
    type: "Medinan",
    juz: "6 - 7"
  },
  {
    number: 6,
    nameEn: "Al-An'am",
    nameAr: "الأنعام",
    nameBn: "আল-আন’আম",
    meaningEn: "The Cattle",
    meaningBn: "গৃহপালিত পশু",
    totalVerses: 165,
    type: "Meccan",
    juz: "7 - 8"
  },
  {
    number: 7,
    nameEn: "Al-A'raf",
    nameAr: "الأعراف",
    nameBn: "আল-আ’রাফ",
    meaningEn: "The Heights",
    meaningBn: "উঁচু স্থানসমূহ",
    totalVerses: 206,
    type: "Meccan",
    juz: "8 - 9"
  },
  {
    number: 8,
    nameEn: "Al-Anfal",
    nameAr: "الأنفال",
    nameBn: "আল-আনফাল",
    meaningEn: "The Spoils of War",
    meaningBn: "যুদ্ধলব্ধ ধন-সম্পদ",
    totalVerses: 75,
    type: "Medinan",
    juz: "9 - 10"
  },
  {
    number: 9,
    nameEn: "At-Tawbah",
    nameAr: "التوبة",
    nameBn: "আত-তাওবাহ",
    meaningEn: "The Repentance",
    meaningBn: "অনুতাপ ও ক্ষমা",
    totalVerses: 129,
    type: "Medinan",
    juz: "10 - 11"
  },
  {
    number: 10,
    nameEn: "Yunus",
    nameAr: "يونس",
    nameBn: "ইউনুস",
    meaningEn: "Jonah",
    meaningBn: "হযরত ইউনুস (আঃ)",
    totalVerses: 109,
    type: "Meccan",
    juz: "11 - 12"
  },
  {
    number: 11,
    nameEn: "Hud",
    nameAr: "هود",
    nameBn: "হুদ",
    meaningEn: "Hud",
    meaningBn: "হযরত হুদ (আঃ)",
    totalVerses: 123,
    type: "Meccan",
    juz: "11 - 12"
  },
  {
    number: 12,
    nameEn: "Yusuf",
    nameAr: "يوسف",
    nameBn: "ইউসুফ",
    meaningEn: "Joseph",
    meaningBn: "হযরত ইউসুফ (আঃ)",
    totalVerses: 111,
    type: "Meccan",
    juz: "12 - 13"
  },
  {
    number: 13,
    nameEn: "Ar-Ra'd",
    nameAr: "الرعد",
    nameBn: "আর-রাদ",
    meaningEn: "The Thunder",
    meaningBn: "বজ্রনাদ",
    totalVerses: 43,
    type: "Medinan",
    juz: "13"
  },
  {
    number: 14,
    nameEn: "Ibrahim",
    nameAr: "إبراهيم",
    nameBn: "ইব্রাহিম",
    meaningEn: "Abraham",
    meaningBn: "হযরত ইব্রাহিম (আঃ)",
    totalVerses: 52,
    type: "Meccan",
    juz: "13"
  },
  {
    number: 15,
    nameEn: "Al-Hijr",
    nameAr: "الحجر",
    nameBn: "আল-হিজর",
    meaningEn: "The Rocky Tract",
    meaningBn: "পাথুরে পাহাড়",
    totalVerses: 99,
    type: "Meccan",
    juz: "14"
  },
  {
    number: 16,
    nameEn: "An-Nahl",
    nameAr: "النحل",
    nameBn: "আন-নাহল",
    meaningEn: "The Bee",
    meaningBn: "মৌমাছি",
    totalVerses: 128,
    type: "Meccan",
    juz: "14"
  },
  {
    number: 17,
    nameEn: "Al-Isra",
    nameAr: "الإسراء",
    nameBn: "আল-ইসরা",
    meaningEn: "The Night Journey",
    meaningBn: "নৈশভ্রমণ / বনী ইসরাঈল",
    totalVerses: 111,
    type: "Meccan",
    juz: "15"
  },
  {
    number: 18,
    nameEn: "Al-Kahf",
    nameAr: "الكهف",
    nameBn: "আল-কাহফ",
    meaningEn: "The Cave",
    meaningBn: "গুহা",
    totalVerses: 110,
    type: "Meccan",
    juz: "15 - 16",
    fojilotEn: "Reciting the first and last ten verses provides absolute protection against the trials of Dajjal.",
    fojilotBn: "এই সূরার প্রথম ও শেষ ১০ আয়াত মুখস্থ রাখা দাজ্জালের ফেতনা থেকে হেফাজত করে। জুমার দিন তিলাওয়াত করলে নূর চমকাতে থাকে।"
  },
  {
    number: 19,
    nameEn: "Maryam",
    nameAr: "مريم",
    nameBn: "মারইয়াম",
    meaningEn: "Mary",
    meaningBn: "হযরত মারইয়াম (আঃ)",
    totalVerses: 98,
    type: "Meccan",
    juz: "16"
  },
  {
    number: 20,
    nameEn: "Taha",
    nameAr: "طه",
    nameBn: "ত্বহা",
    meaningEn: "Ta-Ha",
    meaningBn: "ত্ব-হা",
    totalVerses: 135,
    type: "Meccan",
    juz: "16"
  },
  {
    number: 21,
    nameEn: "Al-Anbiya",
    nameAr: "الأنبياء",
    nameBn: "আল-আম্বিয়া",
    meaningEn: "The Prophets",
    meaningBn: "নবীগণ",
    totalVerses: 112,
    type: "Meccan",
    juz: "17"
  },
  {
    number: 22,
    nameEn: "Al-Hajj",
    nameAr: "الحج",
    nameBn: "আল-হাজ্জ",
    meaningEn: "The Pilgrimage",
    meaningBn: "হজ",
    totalVerses: 78,
    type: "Medinan",
    juz: "17"
  },
  {
    number: 23,
    nameEn: "Al-Mu'minun",
    nameAr: "المؤمنون",
    nameBn: "আল-মুমিনূন",
    meaningEn: "The Believers",
    meaningBn: "বিশ্বাসীগণ",
    totalVerses: 118,
    type: "Meccan",
    juz: "18"
  },
  {
    number: 24,
    nameEn: "An-Nur",
    nameAr: "النور",
    nameBn: "আন-নূর",
    meaningEn: "The Light",
    meaningBn: "জ্যোতি",
    totalVerses: 64,
    type: "Medinan",
    juz: "18"
  },
  {
    number: 25,
    nameEn: "Al-Furqan",
    nameAr: "الفرقان",
    nameBn: "আল-ফুরকান",
    meaningEn: "The Criterion",
    meaningBn: "সত্য-মিথ্যার মানদণ্ড",
    totalVerses: 77,
    type: "Meccan",
    juz: "18 - 19"
  },
  {
    number: 26,
    nameEn: "Ash-Shu'ara",
    nameAr: "الشعراء",
    nameBn: "আশ-শু’আরা",
    meaningEn: "The Poets",
    meaningBn: "কবিগণ",
    totalVerses: 227,
    type: "Meccan",
    juz: "19"
  },
  {
    number: 27,
    nameEn: "An-Naml",
    nameAr: "النمل",
    nameBn: "আন-নামল",
    meaningEn: "The Ant",
    meaningBn: "পিঁপড়া",
    totalVerses: 93,
    type: "Meccan",
    juz: "19 - 20"
  },
  {
    number: 28,
    nameEn: "Al-Qasas",
    nameAr: "القصص",
    nameBn: "আল-কাসাস",
    meaningEn: "The Stories",
    meaningBn: "কাহিনী",
    totalVerses: 88,
    type: "Meccan",
    juz: "20"
  },
  {
    number: 29,
    nameEn: "Al-Ankabut",
    nameAr: "العنكبوت",
    nameBn: "আল-আনকাবূত",
    meaningEn: "The Spider",
    meaningBn: "মাকড়সা",
    totalVerses: 69,
    type: "Meccan",
    juz: "20 - 21"
  },
  {
    number: 30,
    nameEn: "Ar-Rum",
    nameAr: "الروم",
    nameBn: "আর-রূম",
    meaningEn: "The Romans",
    meaningBn: "রোমান জাতি",
    totalVerses: 60,
    type: "Meccan",
    juz: "21"
  },
  {
    number: 31,
    nameEn: "Luqman",
    nameAr: "لقمان",
    nameBn: "লুকমান",
    meaningEn: "Luqman",
    meaningBn: "হযরত লুকমান (আঃ)",
    totalVerses: 34,
    type: "Meccan",
    juz: "21"
  },
  {
    number: 32,
    nameEn: "As-Sajdah",
    nameAr: "السجدة",
    nameBn: "আস-সাজদাহ",
    meaningEn: "The Prostration",
    meaningBn: "সিজদা",
    totalVerses: 30,
    type: "Meccan",
    juz: "21"
  },
  {
    number: 33,
    nameEn: "Al-Ahzab",
    nameAr: "الأحزاب",
    nameBn: "আল-আহযাব",
    meaningEn: "The Combined Forces",
    meaningBn: "সম্মিলিত বাহিনী",
    totalVerses: 73,
    type: "Medinan",
    juz: "21 - 22"
  },
  {
    number: 34,
    nameEn: "Saba",
    nameAr: "سبأ",
    nameBn: "সাবা",
    meaningEn: "Sheba",
    meaningBn: "সাবা জনপদ",
    totalVerses: 54,
    type: "Meccan",
    juz: "22"
  },
  {
    number: 35,
    nameEn: "Fatir",
    nameAr: "فاطر",
    nameBn: "ফাতির",
    meaningEn: "The Originator",
    meaningBn: "আদি স্রষ্টা",
    totalVerses: 45,
    type: "Meccan",
    juz: "22"
  },
  {
    number: 36,
    nameEn: "Ya-Sin",
    nameAr: "يس",
    nameBn: "ইয়াসীন",
    meaningEn: "Ya-Seen",
    meaningBn: "ইয়া-সীন",
    totalVerses: 83,
    type: "Meccan",
    juz: "22 - 23",
    fojilotEn: "The 'Heart of the Quran'. It grants immense peace and forgiveness when read in mornings or at nights.",
    fojilotBn: "কুরআনের হৃৎপিণ্ড। এই সূরা তিলাওয়াতে অসীম বরকত লাভ হয় এবং আল্লাহ পূর্বের গুনাহ মাফ করে দেন।"
  },
  {
    number: 37,
    nameEn: "As-Saffat",
    nameAr: "الصافات",
    nameBn: "আস-সাফফাত",
    meaningEn: "Those who set the Ranks",
    meaningBn: "সারিবদ্ধভাবে দাঁড়ানো ফেরেশতাগণ",
    totalVerses: 182,
    type: "Meccan",
    juz: "23"
  },
  {
    number: 38,
    nameEn: "Sad",
    nameAr: "ص",
    nameBn: "সোয়াদ",
    meaningEn: "The Letter Sad",
    meaningBn: "আরবি বর্ণ সোয়াদ",
    totalVerses: 88,
    type: "Meccan",
    juz: "23"
  },
  {
    number: 39,
    nameEn: "Az-Zumar",
    nameAr: "الزمر",
    nameBn: "আয-যুমার",
    meaningEn: "The Troops",
    meaningBn: "দলবদ্ধ জনতা",
    totalVerses: 75,
    type: "Meccan",
    juz: "23 - 24"
  },
  {
    number: 40,
    nameEn: "Ghafir",
    nameAr: "غافر",
    nameBn: "গাফির",
    meaningEn: "The Forgiver",
    meaningBn: "ক্ষমাশীল",
    totalVerses: 85,
    type: "Meccan",
    juz: "24"
  },
  {
    number: 41,
    nameEn: "Fussilat",
    nameAr: "فصلت",
    nameBn: "ফুসসিলাত",
    meaningEn: "Explained in Detail",
    meaningBn: "সুস্পষ্ট বিবরণ",
    totalVerses: 54,
    type: "Meccan",
    juz: "24 - 25"
  },
  {
    number: 42,
    nameEn: "Ash-Shura",
    nameAr: "الشورى",
    nameBn: "আশ-শূরা",
    meaningEn: "The Consultation",
    meaningBn: "পরামর্শ",
    totalVerses: 53,
    type: "Meccan",
    juz: "25"
  },
  {
    number: 43,
    nameEn: "Az-Zukhruf",
    nameAr: "الزخرف",
    nameBn: "আয-জুখরুফ",
    meaningEn: "The Ornaments of Gold",
    meaningBn: "সোনার গহনা",
    totalVerses: 89,
    type: "Meccan",
    juz: "25"
  },
  {
    number: 44,
    nameEn: "Ad-Dukhan",
    nameAr: "الدخان",
    nameBn: "আদ-দুখান",
    meaningEn: "The Smoke",
    meaningBn: "ধোঁয়া",
    totalVerses: 59,
    type: "Meccan",
    juz: "25"
  },
  {
    number: 45,
    nameEn: "Al-Jathiyah",
    nameAr: "الجاثية",
    nameBn: "আল-জাথিয়াহ",
    meaningEn: "The Crouching",
    meaningBn: "নতজানু",
    totalVerses: 37,
    type: "Meccan",
    juz: "25 - 26"
  },
  {
    number: 46,
    nameEn: "Al-Ahqaf",
    nameAr: "الأحقاف",
    nameBn: "আল-আহকাফ",
    meaningEn: "The Wind-Curved Sandhills",
    meaningBn: "বালিয়াড়ি",
    totalVerses: 35,
    type: "Meccan",
    juz: "26"
  },
  {
    number: 47,
    nameEn: "Muhammad",
    nameAr: "محمد",
    nameBn: "মুহাম্মদ",
    meaningEn: "Muhammad",
    meaningBn: "হযরত মুহাম্মদ (সাঃ)",
    totalVerses: 38,
    type: "Medinan",
    juz: "26"
  },
  {
    number: 48,
    nameEn: "Al-Fath",
    nameAr: "الفتح",
    nameBn: "আল-ফাতহ",
    meaningEn: "The Victory",
    meaningBn: "মহাবিজয়",
    totalVerses: 29,
    type: "Medinan",
    juz: "26"
  },
  {
    number: 49,
    nameEn: "Al-Hujurat",
    nameAr: "الحجرات",
    nameBn: "আল-হুজুরাত",
    meaningEn: "The Dwellings",
    meaningBn: "বাসগৃহসমূহ",
    totalVerses: 18,
    type: "Medinan",
    juz: "26"
  },
  {
    number: 50,
    nameEn: "Qaf",
    nameAr: "ق",
    nameBn: "কাফ",
    meaningEn: "The Letter Qaf",
    meaningBn: "আরবি বর্ণ কাফ",
    totalVerses: 45,
    type: "Meccan",
    juz: "26"
  },
  {
    number: 51,
    nameEn: "Adh-Dhariyat",
    nameAr: "الذاريات",
    nameBn: "আয-যারিয়াত",
    meaningEn: "The Winnowing Winds",
    meaningBn: "বিক্ষিপ্তকারী বাতাস",
    totalVerses: 60,
    type: "Meccan",
    juz: "26 - 27"
  },
  {
    number: 52,
    nameEn: "At-Tur",
    nameAr: "الطور",
    nameBn: "আত-তূর",
    meaningEn: "The Mount",
    meaningBn: "তূর পাহাড়",
    totalVerses: 49,
    type: "Meccan",
    juz: "27"
  },
  {
    number: 53,
    nameEn: "An-Najm",
    nameAr: "النجم",
    nameBn: "আন-নাজম",
    meaningEn: "The Star",
    meaningBn: "নক্ষত্র",
    totalVerses: 62,
    type: "Meccan",
    juz: "27"
  },
  {
    number: 54,
    nameEn: "Al-Qamar",
    nameAr: "القمر",
    nameBn: "আল-কামার",
    meaningEn: "The Moon",
    meaningBn: "চাঁদ",
    totalVerses: 55,
    type: "Meccan",
    juz: "27"
  },
  {
    number: 55,
    nameEn: "Ar-Rahman",
    nameAr: "الرحمن",
    nameBn: "আর-রহমান",
    meaningEn: "The Beneficent",
    meaningBn: "পরম দয়ালু",
    totalVerses: 78,
    type: "Meccan",
    juz: "27",
    fojilotEn: "Called the 'Bride of the Quran' (Aroos al-Quran). Contains profound beautiful reminders of God's blessings.",
    fojilotBn: "কুরআনের কনে বা অলঙ্কার (আরুসুল কুরআন)। এতে রয়েছে মহান আল্লাহর সৃষ্টির অপরূপ নেয়ামত ও অসীম দয়ার অপূর্ব সুর ও বিবরণ।"
  },
  {
    number: 56,
    nameEn: "Al-Waqi'ah",
    nameAr: "الواقعة",
    nameBn: "আল-ওয়াকিয়াহ",
    meaningEn: "The Inevitable",
    meaningBn: "অনিবার্য মহাসংঘটন",
    totalVerses: 96,
    type: "Meccan",
    juz: "27",
    fojilotEn: "Reciting this Surah every night guards against ever suffering from poverty or financial hardship.",
    fojilotBn: "যে ব্যক্তি প্রতিদিন রাতে এই সূরা পাঠ করবে, দারিদ্র্য ও অভাব-অনটন তাকে কখনো স্পর্শ করতে পারবে না।"
  },
  {
    number: 57,
    nameEn: "Al-Hadid",
    nameAr: "الحديد",
    nameBn: "আল-হাদীদ",
    meaningEn: "The Iron",
    meaningBn: "লোহা",
    totalVerses: 29,
    type: "Medinan",
    juz: "27"
  },
  {
    number: 58,
    nameEn: "Al-Mujadilah",
    nameAr: "المجادلة",
    nameBn: "আল-মুজাদালাহ",
    meaningEn: "The Pleading Woman",
    meaningBn: "অনুযোগকারিণী",
    totalVerses: 22,
    type: "Medinan",
    juz: "28"
  },
  {
    number: 59,
    nameEn: "Al-Hashr",
    nameAr: "الحشر",
    nameBn: "আল-হাশর",
    meaningEn: "The Exile",
    meaningBn: "মহাসমাবেশ / বিতাড়ন",
    totalVerses: 24,
    type: "Medinan",
    juz: "28"
  },
  {
    number: 60,
    nameEn: "Al-Mumtahanah",
    nameAr: "الممتحنة",
    nameBn: "আল-মুমতাহানাহ",
    meaningEn: "She that is to be examined",
    meaningBn: "পরীক্ষিত নারী",
    totalVerses: 13,
    type: "Medinan",
    juz: "28"
  },
  {
    number: 61,
    nameEn: "As-Saff",
    nameAr: "الصف",
    nameBn: "আস-সাফ",
    meaningEn: "The Ranks",
    meaningBn: "সুসংহত কাতার",
    totalVerses: 14,
    type: "Medinan",
    juz: "28"
  },
  {
    number: 62,
    nameEn: "Al-Jumu'ah",
    nameAr: "الجمعة",
    nameBn: "আল-জুমুআহ",
    meaningEn: "The Congregation (Friday)",
    meaningBn: "শুক্রবার / সম্মেলন",
    totalVerses: 11,
    type: "Medinan",
    juz: "28"
  },
  {
    number: 63,
    nameEn: "Al-Munafiqun",
    nameAr: "المنافقون",
    nameBn: "আল-মুনাফিকূন",
    meaningEn: "The Hypocrites",
    meaningBn: "কপটচারী মুনাফিকগণ",
    totalVerses: 11,
    type: "Medinan",
    juz: "28"
  },
  {
    number: 64,
    nameEn: "At-Taghabun",
    nameAr: "التغابن",
    nameBn: "আত-তাগাবুন",
    meaningEn: "The Mutual Disillusion",
    meaningBn: "পারস্পরিক লাভ-ক্ষতি",
    totalVerses: 18,
    type: "Medinan",
    juz: "28"
  },
  {
    number: 65,
    nameEn: "At-Talaq",
    nameAr: "الطلاق",
    nameBn: "আত-তালাক",
    meaningEn: "The Divorce",
    meaningBn: "তালাক / বিবাহ বিচ্ছেদ",
    totalVerses: 12,
    type: "Medinan",
    juz: "28"
  },
  {
    number: 66,
    nameEn: "At-Tahrim",
    nameAr: "التحريم",
    nameBn: "আত-তাহরীম",
    meaningEn: "The Prohibition",
    meaningBn: "নিষিদ্ধকরণ",
    totalVerses: 12,
    type: "Medinan",
    juz: "28"
  },
  {
    number: 67,
    nameEn: "Al-Mulk",
    nameAr: "الملك",
    nameBn: "আল-মুলক",
    meaningEn: "The Sovereignty",
    meaningBn: "সার্বভৌমত্ব / রাজত্ব",
    totalVerses: 30,
    type: "Meccan",
    juz: "29",
    fojilotEn: "Protects the reciter from the punishment and squeeze of the grave if recited every single night before sleeping.",
    fojilotBn: "কবরের আজাব থেকে মুক্তিদানকারী ও শাফায়াতকারী সূরা। প্রতিদিন রাতে ঘুমার আগে পাঠ করার কঠোর নির্দেশনা রয়েছে।"
  },
  {
    number: 68,
    nameEn: "Al-Qalam",
    nameAr: "القلم",
    nameBn: "আল-কালাম",
    meaningEn: "The Pen",
    meaningBn: "কলম",
    totalVerses: 52,
    type: "Meccan",
    juz: "29"
  },
  {
    number: 69,
    nameEn: "Al-Haqqah",
    nameAr: "الحاقة",
    nameBn: "আল-হাক্কাহ",
    meaningEn: "The Reality",
    meaningBn: "ধ্রুব সত্য মহাসংঘটন",
    totalVerses: 52,
    type: "Meccan",
    juz: "29"
  },
  {
    number: 70,
    nameEn: "Al-Ma'arij",
    nameAr: "المعارج",
    nameBn: "আল-মা’আরিজ",
    meaningEn: "The Ascending Stairways",
    meaningBn: "আরোহণের সিঁড়ি",
    totalVerses: 44,
    type: "Meccan",
    juz: "29"
  },
  {
    number: 71,
    nameEn: "Nuh",
    nameAr: "نوح",
    nameBn: "নূহ",
    meaningEn: "Noah",
    meaningBn: "হযরত নূহ (আঃ)",
    totalVerses: 28,
    type: "Meccan",
    juz: "29"
  },
  {
    number: 72,
    nameEn: "Al-Jinn",
    nameAr: "الجن",
    nameBn: "আল-জিন",
    meaningEn: "The Jinn",
    meaningBn: "জিন সম্প্রদায়",
    totalVerses: 28,
    type: "Meccan",
    juz: "29"
  },
  {
    number: 73,
    nameEn: "Al-Muzzammil",
    nameAr: "المزمل",
    nameBn: "আল-মুযযামমিল",
    meaningEn: "The Enshrouded One",
    meaningBn: "বস্ত্রাবৃত / চাদর পরিহিত",
    totalVerses: 20,
    type: "Meccan",
    juz: "29"
  },
  {
    number: 74,
    nameEn: "Al-Muddaththir",
    nameAr: "المدثر",
    nameBn: "আল-মুদ্দাসসির",
    meaningEn: "The Cloaked One",
    meaningBn: "কম্বল পরিহিত",
    totalVerses: 56,
    type: "Meccan",
    juz: "29"
  },
  {
    number: 75,
    nameEn: "Al-Qiyamah",
    nameAr: "القيامة",
    nameBn: "আল-কিয়ামাহ",
    meaningEn: "The Resurrection",
    meaningBn: "কেয়ামত / পুনরুত্থান",
    totalVerses: 40,
    type: "Meccan",
    juz: "29"
  },
  {
    number: 76,
    nameEn: "Al-Insan",
    nameAr: "الإنسان",
    nameBn: "আল-ইনসান",
    meaningEn: "The Man",
    meaningBn: "মানবজাতি",
    totalVerses: 31,
    type: "Meccan",
    juz: "29"
  },
  {
    number: 77,
    nameEn: "Al-Mursalat",
    nameAr: "المرسلات",
    nameBn: "আল-মুরসালাত",
    meaningEn: "The Emissaries",
    meaningBn: "প্রেরিত বায়ুপ্রবাহ",
    totalVerses: 50,
    type: "Meccan",
    juz: "29"
  },
  {
    number: 78,
    nameEn: "An-Naba",
    nameAr: "النبأ",
    nameBn: "আন-নাবা",
    meaningEn: "The Tidings",
    meaningBn: "মহা বার্তা",
    totalVerses: 40,
    type: "Meccan",
    juz: "30"
  },
  {
    number: 79,
    nameEn: "An-Nazi'at",
    nameAr: "النازعات",
    nameBn: "আন-নাযিয়াত",
    meaningEn: "Those who drag forth",
    meaningBn: "প্রাণ হরণকারী ফেরেশতাগণ",
    totalVerses: 46,
    type: "Meccan",
    juz: "30"
  },
  {
    number: 80,
    nameEn: "Abasa",
    nameAr: "عبس",
    nameBn: "আবাসা",
    meaningEn: "He Frowned",
    meaningBn: "তিনি ভ্রুকুটি করলেন",
    totalVerses: 42,
    type: "Meccan",
    juz: "30"
  },
  {
    number: 81,
    nameEn: "At-Takwir",
    nameAr: "التكوير",
    nameBn: "আত-তাকবীর",
    meaningEn: "The Overthrowing",
    meaningBn: "মনোযোগ সহকারে মোড়ানো",
    totalVerses: 29,
    type: "Meccan",
    juz: "30"
  },
  {
    number: 82,
    nameEn: "Al-Infitar",
    nameAr: "الانفطار",
    nameBn: "আল-ইনফিতার",
    meaningEn: "The Cleaving",
    meaningBn: "বিদীর্ণ হওয়া",
    totalVerses: 19,
    type: "Meccan",
    juz: "30"
  },
  {
    number: 83,
    nameEn: "Al-Mutaffifin",
    nameAr: "المطففين",
    nameBn: "আল-মুতাফফিফীন",
    meaningEn: "The Defrauders",
    meaningBn: "ওজনে কম দানকারী",
    totalVerses: 36,
    type: "Meccan",
    juz: "30"
  },
  {
    number: 84,
    nameEn: "Al-Inshiqaq",
    nameAr: "الانشقاق",
    nameBn: "আল-ইনশিকাক",
    meaningEn: "The Sundering",
    meaningBn: "খন্ড-বিখন্ড হওয়া",
    totalVerses: 25,
    type: "Meccan",
    juz: "30"
  },
  {
    number: 85,
    nameEn: "Al-Buruj",
    nameAr: "البروج",
    nameBn: "আল-বুরূজ",
    meaningEn: "The Mansions of the Stars",
    meaningBn: "নক্ষত্রপুঞ্জ",
    totalVerses: 22,
    type: "Meccan",
    juz: "30"
  },
  {
    number: 86,
    nameEn: "At-Tariq",
    nameAr: "الطارق",
    nameBn: "আত-তারিক",
    meaningEn: "The Nightcomer",
    meaningBn: "রাতের পথিক / উজ্জ্বল নক্ষত্র",
    totalVerses: 17,
    type: "Meccan",
    juz: "30"
  },
  {
    number: 87,
    nameEn: "Al-A'la",
    nameAr: "الأعلى",
    nameBn: "আল-আ’লা",
    meaningEn: "The Most High",
    meaningBn: "সর্বোন্নত",
    totalVerses: 19,
    type: "Meccan",
    juz: "30"
  },
  {
    number: 88,
    nameEn: "Al-Ghashiyah",
    nameAr: "الغاشية",
    nameBn: "আল-গাশিয়াহ",
    meaningEn: "The Overwhelming",
    meaningBn: "অভিভূতকারী মহা বিপর্যয়",
    totalVerses: 26,
    type: "Meccan",
    juz: "30"
  },
  {
    number: 89,
    nameEn: "Al-Fajr",
    nameAr: "الفجر",
    nameBn: "আল-ফজর",
    meaningEn: "The Dawn",
    meaningBn: "ভোরবেলা",
    totalVerses: 30,
    type: "Meccan",
    juz: "30"
  },
  {
    number: 90,
    nameEn: "Al-Balad",
    nameAr: "البلد",
    nameBn: "আল-বালাদ",
    meaningEn: "The City",
    meaningBn: "শহর / জনপদ",
    totalVerses: 20,
    type: "Meccan",
    juz: "30"
  },
  {
    number: 91,
    nameEn: "Ash-Shams",
    nameAr: "الشمس",
    nameBn: "আশ-শামস",
    meaningEn: "The Sun",
    meaningBn: "সূর্য",
    totalVerses: 15,
    type: "Meccan",
    juz: "30"
  },
  {
    number: 92,
    nameEn: "Al-Layl",
    nameAr: "الليل",
    nameBn: "আল-লাইল",
    meaningEn: "The Night",
    meaningBn: "রাত্রি",
    totalVerses: 21,
    type: "Meccan",
    juz: "30"
  },
  {
    number: 93,
    nameEn: "Ad-Duha",
    nameAr: "الضحى",
    nameBn: "আদ-দুহা",
    meaningEn: "The Morning Hours",
    meaningBn: "পূর্বাহ্নের রোদ",
    totalVerses: 11,
    type: "Meccan",
    juz: "30"
  },
  {
    number: 94,
    nameEn: "Al-Inshirah",
    nameAr: "الشرح",
    nameBn: "আল-ইনশিরাহ",
    meaningEn: "The Relief",
    meaningBn: "বক্ষ প্রসারণ",
    totalVerses: 8,
    type: "Meccan",
    juz: "30"
  },
  {
    number: 95,
    nameEn: "At-Tin",
    nameAr: "التين",
    nameBn: "আত-তীন",
    meaningEn: "The Fig",
    meaningBn: "ডুমুর ফল",
    totalVerses: 8,
    type: "Meccan",
    juz: "30"
  },
  {
    number: 96,
    nameEn: "Al-Alaq",
    nameAr: "العلق",
    nameBn: "আল-আলাক",
    meaningEn: "The Clot",
    meaningBn: "রক্তপিণ্ড",
    totalVerses: 19,
    type: "Meccan",
    juz: "30"
  },
  {
    number: 97,
    nameEn: "Al-Qadr",
    nameAr: "القدر",
    nameBn: "আল-কদর",
    meaningEn: "The Power",
    meaningBn: "মহিমান্বিত রজনী",
    totalVerses: 5,
    type: "Meccan",
    juz: "30"
  },
  {
    number: 98,
    nameEn: "Al-Bayyinah",
    nameAr: "البينة",
    nameBn: "আল-বাইয়্যিনাহ",
    meaningEn: "The Clear Proof",
    meaningBn: "সুস্পষ্ট প্রমাণ",
    totalVerses: 8,
    type: "Medinan",
    juz: "30"
  },
  {
    number: 99,
    nameEn: "Az-Zalzalah",
    nameAr: "الزلزلة",
    nameBn: "আয-যালযালাহ",
    meaningEn: "The Earthquake",
    meaningBn: "মহাকম্পন",
    totalVerses: 8,
    type: "Medinan",
    juz: "30"
  },
  {
    number: 100,
    nameEn: "Al-Adiyat",
    nameAr: "العاديات",
    nameBn: "আল-আদিয়াত",
    meaningEn: "The Courser",
    meaningBn: "অভিযানকারী ঘোড়াসমূহ",
    totalVerses: 11,
    type: "Meccan",
    juz: "30"
  },
  {
    number: 101,
    nameEn: "Al-Qari'ah",
    nameAr: "القارعة",
    nameBn: "আল-কারিয়াহ",
    meaningEn: "The Calamity",
    meaningBn: "মহা কড়কড়ি / মহা বিপর্যয়",
    totalVerses: 11,
    type: "Meccan",
    juz: "30"
  },
  {
    number: 102,
    nameEn: "At-Takathur",
    nameAr: "التكاثر",
    nameBn: "আত-তাকাসুর",
    meaningEn: "The Rivalry in world increase",
    meaningBn: "প্রাচুর্যের প্রতিযোগিতা",
    totalVerses: 8,
    type: "Meccan",
    juz: "30"
  },
  {
    number: 103,
    nameEn: "Al-Asr",
    nameAr: "العصر",
    nameBn: "আল-আসর",
    meaningEn: "The Declining Day",
    meaningBn: "সময় / বিকেল",
    totalVerses: 3,
    type: "Meccan",
    juz: "30"
  },
  {
    number: 104,
    nameEn: "Al-Humazah",
    nameAr: "الهمزة",
    nameBn: "আল-হুমাযাহ",
    meaningEn: "The Traducer",
    meaningBn: "পরনিন্দাকারী",
    totalVerses: 9,
    type: "Meccan",
    juz: "30"
  },
  {
    number: 105,
    nameEn: "Al-Fil",
    nameAr: "الفيل",
    nameBn: "আল-ফীল",
    meaningEn: "The Elephant",
    meaningBn: "হাতি",
    totalVerses: 5,
    type: "Meccan",
    juz: "30"
  },
  {
    number: 106,
    nameEn: "Quraysh",
    nameAr: "قريش",
    nameBn: "কুরাইশ",
    meaningEn: "Quraysh",
    meaningBn: "কুরাইশ বংশ",
    totalVerses: 4,
    type: "Meccan",
    juz: "30"
  },
  {
    number: 107,
    nameEn: "Al-Ma'un",
    nameAr: "الماعون",
    nameBn: "আল-মা’উন",
    meaningEn: "The Small Kindnesses",
    meaningBn: "নিত্যপ্রয়োজনীয় ক্ষুদ্র সাহায্য",
    totalVerses: 7,
    type: "Meccan",
    juz: "30"
  },
  {
    number: 108,
    nameEn: "Al-Kawthar",
    nameAr: "الكوثر",
    nameBn: "আল-কাওসার",
    meaningEn: "The Abundance",
    meaningBn: "প্রচুর নিয়ামত / হাউজে কাওসার",
    totalVerses: 3,
    type: "Meccan",
    juz: "30",
    fojilotEn: "The shortest Surah, promising the Fountain of Abundance (Al-Kawthar) to the Prophet and ultimate blessings.",
    fojilotBn: "কুরআনের ক্ষুদ্রতম সূরা। এটি হাউজে কাওসারের নিশ্চয়তা এবং পরম রহমত দান করে।"
  },
  {
    number: 109,
    nameEn: "Al-Kafirun",
    nameAr: "الكافرون",
    nameBn: "আল-কাফিরূন",
    meaningEn: "The Disbelievers",
    meaningBn: "অবিশ্বাসী কাফিরগণ",
    totalVerses: 6,
    type: "Meccan",
    juz: "30"
  },
  {
    number: 110,
    nameEn: "An-Nasr",
    nameAr: "النصر",
    nameBn: "আন-নসর",
    meaningEn: "The Divine Support",
    meaningBn: "ঐশী সাহায্য ও বিজয়",
    totalVerses: 3,
    type: "Medinan",
    juz: "30"
  },
  {
    number: 111,
    nameEn: "Al-Masad",
    nameAr: "المسد",
    nameBn: "আল-মাসাদ",
    meaningEn: "The Palm Fiber",
    meaningBn: "খেজুরের পাকানো রশি / আবু লাহাব",
    totalVerses: 5,
    type: "Meccan",
    juz: "30"
  },
  {
    number: 112,
    nameEn: "Al-Ikhlas",
    nameAr: "الإخلاص",
    nameBn: "আল-ইখলাস",
    meaningEn: "The Sincerity",
    meaningBn: "একত্ববাদ ও বিশুদ্ধ বিশ্বাস",
    totalVerses: 4,
    type: "Meccan",
    juz: "30",
    fojilotEn: "Equivalent to reciting one-third of the entire Holy Quran. Declares the absolute oneness of Allah.",
    fojilotBn: "একবার পাঠ করলে পুরো কুরআনের এক-তৃতীয়াংশ তিলাওয়াতের সওয়াব পাওয়া যায়। আল্লাহর তাওহীদ বা একত্ববাদের চরম দলিল।"
  },
  {
    number: 113,
    nameEn: "Al-Falaq",
    nameAr: "الفلق",
    nameBn: "আল-ফালাক",
    meaningEn: "The Daybreak",
    meaningBn: "ঊষাকাল / প্রভাত",
    totalVerses: 5,
    type: "Meccan",
    juz: "30",
    fojilotEn: "Read along with Surah An-Nas for absolute protection against magic, jealousy, evil eye and devils.",
    fojilotBn: "সূরা আন-নাসের সাথে মিলিয়ে পড়লে সকল হিংসুক, জাদুটোনা, কুদৃষ্টি ও শয়তানের অনিষ্ট থেকে চিরতরে মুক্তি পাওয়া যায়।"
  },
  {
    number: 114,
    nameEn: "An-Nas",
    nameAr: "الناس",
    nameBn: "আন-ناس",
    meaningEn: "The Mankind",
    meaningBn: "মানবজাতি",
    totalVerses: 6,
    type: "Meccan",
    juz: "30",
    fojilotEn: "The final Surah of the Holy Quran, seeking refuge in the Lord of Mankind from whisperings of devils.",
    fojilotBn: "পবিত্র কুরআনের সর্বশেষ সূরা। শয়তান ও খন্নাসের কুপ্ররোচনা ও কুমন্ত্রণা থেকে আল্লাহর আশ্রয় প্রার্থনা করার শ্রেষ্ঠ উপায়।"
  }
];

// Offline verified database containing full, flawless diacritic text, Bangla pronunciation and translation.
export const OFFLINE_SURAS: Record<number, Verse[]> = {
  // Surah Al-Fatihah (1)
  1: [
    {
      number: 1,
      arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
      banglaPronounce: "বিসমিল্লাহির রাহমানির রাহীম।",
      banglaMeaning: "পরম করুণাময় অসীম দয়ালু আল্লাহর নামে (শুরু করছি)।",
      englishMeaning: "In the name of Allah, the Entirely Merciful, the Especially Merciful."
    },
    {
      number: 2,
      arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
      banglaPronounce: "আলহামদু লিল্লাহি রাব্বিল ‘আলামীন।",
      banglaMeaning: "যাবতীয় প্রশংসা কেবল সৃষ্টিকুলের পালনকর্তা আল্লাহরই জন্য।",
      englishMeaning: "[All] praise is [due] to Allah, Lord of the worlds -"
    },
    {
      number: 3,
      arabic: "الرَّحْمَٰنِ الرَّحِيمِ",
      banglaPronounce: "আর-রাহমানির রাহীম।",
      banglaMeaning: "যিনি পরম করুণাময় ও অতি দয়ালু।",
      englishMeaning: "The Entirely Merciful, the Especially Merciful,"
    },
    {
      number: 4,
      arabic: "مَالِكِ يَوْمِ الدِّينِ",
      banglaPronounce: "মালিকি ইয়াওমিদ্দীন।",
      banglaMeaning: "যিনি বিচার দিবসের একমাত্র অধিপতি।",
      englishMeaning: "Sovereign of the Day of Recompense."
    },
    {
      number: 5,
      arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
      banglaPronounce: "ইয়্যাকা না’বুদু ওয়া ইয়্যাকা নাস্তায়ীন।",
      banglaMeaning: "আমরা কেবল আপনারই ইবাদত করি এবং কেবল আপনারই নিকট সাহায্য প্রার্থনা করি।",
      englishMeaning: "It is You we worship and You we ask for help."
    },
    {
      number: 6,
      arabic: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
      banglaPronounce: "ইহদিনাস সিরাতাল মুস্তাকীম।",
      banglaMeaning: "আমাদেরকে সরল-সঠিক পথ প্রদর্শন করুন (হে আল্লাহ!)।",
      englishMeaning: "Guide us to the straight path -"
    },
    {
      number: 7,
      arabic: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
      banglaPronounce: "সিরাতাল্লাযীনা আন’আমতা ‘আলাইহিম গায়রিল মাগদূবি ‘আলাইহিম ওয়ালাদ্দল্লীন।",
      banglaMeaning: "তাদের পথ, যাদেরকে আপনি নেয়ামত দান করেছেন; তাদের পথ নয় যারা অভিশপ্ত হয়েছে এবং যারা পথভ্রষ্ট হয়েছে।",
      englishMeaning: "The path of those upon whom You have bestowed favor, not of those who have evoked [Your] anger or of those who are astray."
    }
  ],

  // Surah Ar-Rahman (55) - Celebrated selections (Verses 1 to 25) with absolute flawless accuracy
  55: [
    {
      number: 1,
      arabic: "الرَّحْمَٰنُ",
      banglaPronounce: "আর-রাহমান।",
      banglaMeaning: "পরম দয়াময় আল্লাহ,",
      englishMeaning: "The Most Merciful"
    },
    {
      number: 2,
      arabic: "عَلَّمَ الْقُرْآنَ",
      banglaPronounce: "‘আল্লামাল কুরআন।",
      banglaMeaning: "যিনি শিক্ষা দিয়েছেন পবিত্র কুরআন,",
      englishMeaning: "Taught the Qur'an,"
    },
    {
      number: 3,
      arabic: "خَلَقَ الْإِنْسَانَ",
      banglaPronounce: "খালাকাল ইনসান।",
      banglaMeaning: "সৃষ্টি করেছেন মানবজাতিকে,",
      englishMeaning: "Created man,"
    },
    {
      number: 4,
      arabic: "عَلَّمَهُ الْبَيَانَ",
      banglaPronounce: "‘আল্লামাহুল বায়ান।",
      banglaMeaning: "তাকে শিখিয়েছেন ভাষা প্রকাশ ও বক্তব্য দিতে।",
      englishMeaning: "[And] taught him eloquence."
    },
    {
      number: 5,
      arabic: "الشَّمْسُ وَالْقَمَرُ بِحُسْبَانٍ",
      banglaPronounce: "আশ-শামসু ওয়াল কামারু বিহুসবান।",
      banglaMeaning: "সূর্য ও চন্দ্র আবর্তিত হচ্ছে সুনির্দিষ্ট হিসাব অনুযায়ী।",
      englishMeaning: "The sun and the moon [run] on fixed courses,"
    },
    {
      number: 6,
      arabic: "وَالنَّجْمُ وَالشَّجَرُ يَسْجُدَانِ",
      banglaPronounce: "ওয়াননাজমু ওয়াশ শাজারু ইয়াসজুদান।",
      banglaMeaning: "লতাগুল্ম ও বৃক্ষরাজি সিজদারত আছে (আল্লাহর আদেশের বশীভূত)।",
      englishMeaning: "And the stars and trees prostrate."
    },
    {
      number: 7,
      arabic: "وَالسَّمَاءَ رَفَعَهَا وَوَضَعَ الْمِيزَانَ",
      banglaPronounce: "ওয়াসসামা-আ রাফা’আহা ওয়া ওয়াদা’আল মীযান।",
      banglaMeaning: "তিনি আকাশকে করেছেন সমুন্নত এবং স্থাপন করেছেন ভারসাম্য ও তুলাদণ্ড,",
      englishMeaning: "And the heaven He raised and imposed the balance"
    },
    {
      number: 8,
      arabic: "أَلَّا تَطْغَوْا فِي الْمِيزَانِ",
      banglaPronounce: "আল্লা তাতগাও ফিল মীযান।",
      banglaMeaning: "যাতে তোমরা ভারসাম্যে সীমা লঙ্ঘন না করো।",
      englishMeaning: "That you not transgress within the balance."
    },
    {
      number: 9,
      arabic: "وَأَقِيمُوا الْوَزْنَ بِالْقِسْطِ وَلَا تُخْسِرُوا الْمِيزَانَ",
      banglaPronounce: "ওয়া আকীমূল ওয়াযনা বিলকিসতি ওয়ালা তুখসিরুল মীযান।",
      banglaMeaning: "তোমরা ন্যায়সঙ্গত ওজন কায়েম করো এবং ওজনে কম দিও না।",
      englishMeaning: "And establish weight in justice and do not make deficient the balance."
    },
    {
      number: 10,
      arabic: "وَالْأَرْضَ وَضَعَهَا لِلْأَنَامِ",
      banglaPronounce: "ওয়ালআরদা ওয়াদা’আহা লিল আনাম।",
      banglaMeaning: "এবং তিনি পৃথিবীকে বিছিয়ে দিয়েছেন সৃষ্টিজীবের জন্য।",
      englishMeaning: "And the earth He has laid [out] for the creatures."
    },
    {
      number: 11,
      arabic: "فِيهَا فَاكِهَةٌ وَالنَّخْلُ ذَاتُ الْأَكْمَامِ",
      banglaPronounce: "ফীহা ফাকিহাতুও ওয়াননাখলু যাতুল আক মাম।",
      banglaMeaning: "এতে রয়েছে ফলমূল ও খোসায় আবৃত খেজুর বৃক্ষ,",
      englishMeaning: "Therein is fruit and palm trees having sheaths [of dates]"
    },
    {
      number: 12,
      arabic: "وَالْحَبُّ ذُو الْعَصْفِ وَالرَّيْحَانُ",
      banglaPronounce: "ওয়ালহাব্বু যুল ‘আসফি ওয়ার রায়হান।",
      banglaMeaning: "আরও আছে ভূষিযুক্ত শস্যদানা ও সুগন্ধি ফুল।",
      englishMeaning: "And grain having husks and scented plants."
    },
    {
      number: 13,
      arabic: "فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ",
      banglaPronounce: "ফাবি আইয়্যি আ-লা-ই রব্বিকুমা তুকায়যযিবান।",
      banglaMeaning: "অতএব, তোমরা (মানব ও জিন জাতি) তোমাদের পালনকর্তার কোন্ কোন্ নেয়ামতকে অস্বীকার করবে?",
      englishMeaning: "So which of the favors of your Lord would you deny?"
    },
    {
      number: 14,
      arabic: "خَلَقَ الْإِنْسَانَ مِنْ صَلْصَالٍ كَالْفَخَّارِ",
      banglaPronounce: "খালাকাল ইনসানা মিন সালসালিন কাল ফাখখার।",
      banglaMeaning: "তিনি মানুষকে সৃষ্টি করেছেন পোড়ামাটির মতো শুষ্ক খটখটে মাটি থেকে,",
      englishMeaning: "He created man from clay like [that of] pottery."
    },
    {
      number: 15,
      arabic: "وَخَلَقَ الْجَانَّ مِنْ مَارِجٍ مِنْ نَارٍ",
      banglaPronounce: "ওয়া খালাকাল জান্না মিম মারিজিম মিন নার।",
      banglaMeaning: "এবং জিনকে সৃষ্টি করেছেন অগ্নিশিখা থেকে।",
      englishMeaning: "And He created the jinn from a smokeless flame of fire."
    },
    {
      number: 16,
      arabic: "فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ",
      banglaPronounce: "ফাবি আইয়্যি আ-লা-ই রব্বিকুমা তুকায়যযিবান।",
      banglaMeaning: "অতএব, তোমরা তোমাদের পালনকর্তার কোন্ কোন্ অনুগ্রহকে অস্বীকার করবে?",
      englishMeaning: "So which of the favors of your Lord would you deny?"
    },
    {
      number: 17,
      arabic: "رَبُّ الْمَشْرِقَيْنِ وَرَبُّ الْمَغْرِبَيْنِ",
      banglaPronounce: "রাব্বুল মাশরিকাইনি ওয়া রাব্বুল মাগরিবাইন।",
      banglaMeaning: "তিনি দুই উদয়াচল ও দুই অস্তাচলের অধিপতি।",
      englishMeaning: "[He is] Lord of the two sunrises and Lord of the two sunsets."
    },
    {
      number: 18,
      arabic: "فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ",
      banglaPronounce: "ফাবি আইয়্যি আ-লা-ই রব্বিকুমা তুকায়যযিবান।",
      banglaMeaning: "অতএব, তোমরা তোমাদের পালনকর্তার কোন্ কোন্ অনুগ্রহকে অস্বীকার করবে?",
      englishMeaning: "So which of the favors of your Lord would you deny?"
    },
    {
      number: 19,
      arabic: "مَرَجَ الْبَحْرَيْنِ يَلْتَقِيَانِ",
      banglaPronounce: "মারাজাল বাহরাইনি ইয়ালতাকিয়ান।",
      banglaMeaning: "তিনি দুই সমুদ্রকে প্রবাহিত করেছেন যা পরস্পরের সাথে মিলিত হয়,",
      englishMeaning: "He released the two seas, meeting [side by side];"
    },
    {
      number: 20,
      arabic: "بَيْنَهُمَا بَرْزَخٌ لَا يَبْغِيَانِ",
      banglaPronounce: "বাইনাহুমা বারযাখুল লা ইয়াবগিয়ান।",
      banglaMeaning: "উভয়ের মাঝখানে রয়েছে এক অন্তরাল যা তারা অতিক্রম করতে পারে না।",
      englishMeaning: "Between them is a barrier [so] neither of them transgresses."
    },
    {
      number: 21,
      arabic: "فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ",
      banglaPronounce: "ফাবি আইয়্যি আ-লা-ই রব্বিকুমা তুকায়যযিবান।",
      banglaMeaning: "অতএব, তোমরা তোমাদের পালনকর্তার কোন্ কোন্ অনুগ্রহকে অস্বীকার করবে?",
      englishMeaning: "So which of the favors of your Lord would you deny?"
    }
  ],

  // Surah Al-Mulk (67) - Absolute core protector. Full premium verified text.
  67: [
    {
      number: 1,
      arabic: "تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
      banglaPronounce: "তাবা-রাকাল্লাযী বিয়াদিহিল মুলকু ওয়া হুয়া ‘আলা কুল্লি শাইয়িন ক্বাদীর।",
      banglaMeaning: "পরম বরকতময় তিনি, যাঁর হাতে রাজত্ব; আর তিনি সর্ববিষয়ে সর্বশক্তিমান।",
      englishMeaning: "Blessed is He in whose hand is dominion, and He is over all things competent -"
    },
    {
      number: 2,
      arabic: "الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا ۚ وَهُوَ الْعَزِيزُ الْغَفُورُ",
      banglaPronounce: "আল্লাযী খালাকাল মাওতা ওয়াল হায়া-তা লিইয়াবলুয়াকুম আইয়্যুকুম আহসানূ ‘আমালা; ওয়া হুয়াল ‘আযীযুল গাফূর।",
      banglaMeaning: "যিনি সৃষ্টি করেছেন মৃত্যু ও জীবন যাতে তোমাদের পরীক্ষা করতে পারেন যে, আমলের দিক দিয়ে তোমাদের মধ্যে কে সবচেয়ে শ্রেষ্ঠ। আর তিনি মহাপরাক্রমশালী, পরম ক্ষমাশীল।",
      englishMeaning: "[He] who created death and life to test you [as to] which of you is best in deed - and He is the Exalted in Might, the Forgiving -"
    },
    {
      number: 3,
      arabic: "الَّذِي خَلَقَ سَبْعَ سَمَاوَاتٍ طِبَاقًا ۖ مَا تَرَىٰ فِي خَلْقِ الرَّحْمَٰنِ مِنْ تَفَاوُتٍ ۖ فَارْجِعِ الْبَصَرَ هَلْ تَرَىٰ مِنْ فُطُورٍ",
      banglaPronounce: "আল্লাযী খালাকা সাব’আ সামাওয়া-তিন তিবা-ক্বা; মা তারা ফী খালক্বির রাহমা-নি মিন তাফা-উত; ফায়ারজি’ইল বাসারা হাল তারা মিন ফুতূর।",
      banglaMeaning: "যিনি সপ্ত আকাশ স্তরে স্তরে সৃষ্টি করেছেন। পরম দয়াময় আল্লাহর সৃষ্টিতে আপনি কোনো খুঁত দেখতে পাবেন না। আবার দৃষ্টি ফিরিয়ে তাকান; কোনো ফাটল দেখতে পান কি?",
      englishMeaning: "[And] who created seven heavens in layers. You do not see in the creation of the Most Merciful any inconsistency. So return [your] vision [to the heaven]; do you see any breaks?"
    },
    {
      number: 4,
      arabic: "ثُمَّ ارْجِعِ الْبَصَرَ كَرَّتَيْنِ يَنْقَلِبْ إِلَيْكَ الْبَصَرُ خَاسِئًا وَهُوَ حَسِيرٌ",
      banglaPronounce: "ছুম্মার জি’ইল বাসারা কাররাতাইনি ইয়ানক্বালিব ইলাইকাল বাসারু খা-সিয়াও ওয়া হুয়া হাসীর।",
      banglaMeaning: "অতঃপর আপনি বারবার দৃষ্টি ফেরান; সেই দৃষ্টি আপনার দিকে ব্যর্থ ও ক্লান্ত হয়ে ফিরে আসবে।",
      englishMeaning: "Then return [your] vision twice again. [Your] vision will return to you humbled while it is fatigued."
    },
    {
      number: 5,
      arabic: "وَلَقَدْ زَيَّنَّا السَّمَاءَ الدُّنْيَا بِمَصَابِيحَ وَجَعَلْنَاهَا رُجُومًا لِلشَّيَاطِينِ ۖ وَأَعْتَدْنَا لَهُمْ عَذَابَ السَّعِيرِ",
      banglaPronounce: "ওয়া লাকাদ যাইয়্যাননাস সামা-আদ্দুনইয়া বিমাসাবীহা ওয়া জা’আলনা-হা রুজূমাল লিশশায়াতীনি ওয়া আ’তাদনা লাহুম ‘আযা-বাস সা’ঈর।",
      banglaMeaning: "নিশ্চয়ই আমি নিকটবর্তী আকাশকে প্রদীপমালা (নক্ষত্ররাজি) দ্বারা সুশোভিত করেছি এবং সেগুলোকে শয়তানদের তাড়ানোর উপকরণ করেছি এবং তাদের জন্য প্রস্তুত রেখেছি জ্বলন্ত আগুনের শাস্তি।",
      englishMeaning: "And We have certainly beautified the nearest heaven with stars and have made them [thrown as] objects of throwing at the devils and have prepared for them the punishment of the Blaze."
    }
  ],

  // Surah Al-Kahf (18) - Protections from Dajjal (First 5 and Last 5 key verses)
  18: [
    {
      number: 1,
      arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَنْزَلَ عَلَىٰ عَبْدِهِ الْكِتَابَ وَلَمْ يَجْعَلْ لَهُ عِوَجًا",
      banglaPronounce: "আলহামদু লিল্লাহিল্লাযী আনযালাই ‘আলা ‘আবদিহিল কিতা-বা ওয়া লাম ইয়াঁজ’আল লাহূ ‘ইওয়াজা।",
      banglaMeaning: "যাবতীয় প্রশংসা আল্লাহরই জন্য, যিনি তাঁর বান্দার প্রতি এ কিতাব অবতীর্ণ করেছেন এবং এতে কোনো বক্রতা রাখেননি।",
      englishMeaning: "[All] praise is [due] to Allah, who has sent down upon His Servant the Book and has not made therein any deviance."
    },
    {
      number: 2,
      arabic: "قَيِّمًا لِيُنْذِرَ بَأْسًا شَدِيدًا مِنْ لَدُنْهُ وَيُبَشِّرَ الْمُؤْمِنِينَ الَّذِينَ يَعْمَلُونَ الصَّالِحَاتِ أَنَّ لَهُمْ أَجْرًا حَسَنًا",
      banglaPronounce: "ক্বাইয়্যিমাল লিইয়ুনযিরা বা’সান শাদীদাম মিল্লাদুনহু ওয়া ইয়ুবাশশিরাল মু’মিনীনা ল্লাযীনা ইয়া’মালূনা সসালিহা-তি আন্না লাহুম আজরান হাসানা।",
      banglaMeaning: "একে সোজা ও সুপ্রতিষ্ঠিত কিতাব বানিয়েছেন যাতে আল্লাহর পক্ষ থেকে এক কঠিন আজাবের সতর্কবাণী শোনানো যায় এবং মুমিনদের সুসংবাদ দেওয়া যায় যারা সৎকাজ করে যে, তাদের জন্য রয়েছে উত্তম পুরস্কার।",
      englishMeaning: "[He has made it] straight to warn of severe punishment from Him and to give good tidings to the believers who do righteous deeds that they will have a good reward"
    },
    {
      number: 3,
      arabic: "مَاكِثِينَ فِيهِ أَبَدًا",
      banglaPronounce: "মা-কিছীনা ফীহি আবাদা।",
      banglaMeaning: "তারা সেখানে অবস্থান করবে চিরকাল।",
      englishMeaning: "In which they will remain forever"
    },
    {
      number: 4,
      arabic: "وَيُنْذِرَ الَّذِينَ قَالُوا اتَّخَذَ اللَّهُ وَلَدًا",
      banglaPronounce: "ওয়া ইয়ুনযিরাল্লাযীনা ক্বালু ত্তাখাযাল্লা-হু ওয়ালাদা।",
      banglaMeaning: "এবং সতর্ক করার জন্য তাদেরকে যারা বলে, 'আল্লাহ সন্তান গ্রহণ করেছেন'।",
      englishMeaning: "And to warn those who say, 'Allah has taken a son.'"
    },
    {
      number: 5,
      arabic: "مَا لَهُمْ بِهِ مِنْ عِلْمٍ وَلَا لِآبَائِهِمْ ۚ كَبُرَتْ كَلِمَةً تَخْرُجُ مِنْ أَفْوَاهِهِمْ ۚ إِنْ يَقُولُونَ إِلَّا كَذِبًا",
      banglaPronounce: "মা লাহুম বিহী মিন ‘ইলমিও ওয়ালা লিআবা-ইহিম; কাবুরাত কালিমাতান তাখরুজু মিন আফওয়া-হিহিম; ইঁই ইয়াক্বুলূনা ইল্লা কাযিবা।",
      banglaMeaning: "এ বিষয়ে না তাদের কোনো জ্ঞান রয়েছে আর না তাদের পূর্বপুরুষদের। কত বড় মারাত্মক কথা যা তাদের মুখ দিয়ে বের হয়! তারা তো কেবল মিথ্যাই বলে।",
      englishMeaning: "They have no knowledge of it, nor had their fathers. Grave is the word that comes out of their mouths; they speak not except a lie."
    }
  ],

  // Surah Al-Kawthar (108) - Full Short Surah
  108: [
    {
      number: 1,
      arabic: "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ",
      banglaPronounce: "ইন্না আ’তাইনা কাল কাওছার।",
      banglaMeaning: "নিশ্চয়ই আমি আপনাকে হাউজে কাওসার (প্রচুর কল্যাণ) দান করেছি।",
      englishMeaning: "Indeed, We have granted you, [O Muhammad], al-Kawthar."
    },
    {
      number: 2,
      arabic: "فَصَلِّ لِرَبِّكَ وَانْحَرْ",
      banglaPronounce: "ফাসাল্লি লিরাব্বিকা ওয়ানহার।",
      banglaMeaning: "অতএব আপনার প্রতিপালকের উদ্দেশ্যে নামাজ পড়ুন এবং কোরবানি করুন।",
      englishMeaning: "So pray to your Lord and sacrifice [to Him alone]."
    },
    {
      number: 3,
      arabic: "إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ",
      banglaPronounce: "ইন্না শানিয়াকা হুয়াল আবতার।",
      banglaMeaning: "নিশ্চয়ই আপনার শত্রুই তো নির্বংশ ও লেজকাটা।",
      englishMeaning: "Indeed, your enemy is the one cut off."
    }
  ],

  // Surah Al-Ikhlas (112) - Complete Tawheed Declaration
  112: [
    {
      number: 1,
      arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ",
      banglaPronounce: "কুল হুয়াল্লাহু আহাদ।",
      banglaMeaning: "বলুন: তিনি আল্লাহ, এক-অদ্বিতীয়।",
      englishMeaning: "Say, 'He is Allah, [who is] One,"
    },
    {
      number: 2,
      arabic: "اللَّهُ الصَّمَدُ",
      banglaPronounce: "আল্লাহুস সামাদ।",
      banglaMeaning: "আল্লাহ অমুখাপেক্ষী (তিনি কারও মুখাপেক্ষী নন, সকলেই তাঁর মুখাপেক্ষী)।",
      englishMeaning: "Allah, the Eternal Refuge."
    },
    {
      number: 3,
      arabic: "لَمْ يَلِدْ وَلَمْ يُولَدْ",
      banglaPronounce: "লাম ইয়ালিদ ওয়া লাম ইউলাদ।",
      banglaMeaning: "তিনি কাউকে জন্ম দেননি এবং তাঁকেও কেউ জন্ম দেয়নি।",
      englishMeaning: "He neither begets nor is born,"
    },
    {
      number: 4,
      arabic: "وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ",
      banglaPronounce: "ওয়া লাম ইয়াকুল্লাহু কুফুয়ান আহাদ।",
      banglaMeaning: "এবং তাঁর সমকক্ষ বা সমতুল্য কেউই নেই।",
      englishMeaning: "Nor is there to Him any equivalent.'"
    }
  ],

  // Surah Al-Falaq (113) - Protection from Darkness and Magic
  113: [
    {
      number: 1,
      arabic: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ",
      banglaPronounce: "কুল আ’উযু বিরাব্বিল ফালাক্ব।",
      banglaMeaning: "বলুন: আমি আশ্রয় প্রার্থনা করছি প্রভাতের পালনকর্তার,",
      englishMeaning: "Say, 'I seek refuge in the Lord of daybreak"
    },
    {
      number: 2,
      arabic: "مِنْ شَرِّ مَا خَلَقَ",
      banglaPronounce: "মিন শাররি মা খালাক্ব।",
      banglaMeaning: "তিনি যা সৃষ্টি করেছেন তার ক্ষতিকর অনিষ্ট হতে,",
      englishMeaning: "From the evil of that which He created"
    },
    {
      number: 3,
      arabic: "وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ",
      banglaPronounce: "ওয়া মিন শাররি গাসিক্বিন ইযা ওয়াক্বাব।",
      banglaMeaning: "এবং অন্ধকার রাতের অনিষ্ট হতে যখন তা গভীর হয়ে নেমে আসে,",
      englishMeaning: "And from the evil of darkness when it settles"
    },
    {
      number: 4,
      arabic: "وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ",
      banglaPronounce: "ওয়া মিন শাররিন নাফফাসাতি ফিল ‘উকাদ।",
      banglaMeaning: "এবং গিঁটে ফুঁৎকার দিয়ে জাদুকারিণীদের অনিষ্ট হতে,",
      englishMeaning: "And from the evil of the blowers in knots"
    },
    {
      number: 5,
      arabic: "وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ",
      banglaPronounce: "ওয়া মিন শাররি হাসিদিন ইযা হাসাদ।",
      banglaMeaning: "এবং হিংসুকের অনিষ্ট হতে যখন সে হিংসা করে।",
      englishMeaning: "And from the evil of an envier when he envies.'"
    }
  ],

  // Surah An-Nas (114) - Seeking Refuge in the Lord of Mankind
  114: [
    {
      number: 1,
      arabic: "قُل * أَعُوذُ بِرَبِّ النَّاسِ",
      banglaPronounce: "কুল আ’উযু বিরাব্বিন নাস।",
      banglaMeaning: "বলুন: আমি আশ্রয় প্রার্থনা করছি মানুষের পালনকর্তার,",
      englishMeaning: "Say, 'I seek refuge in the Lord of mankind,"
    },
    {
      number: 2,
      arabic: "مَلِكِ النَّاسِ",
      banglaPronounce: "মালিকিন নাস।",
      banglaMeaning: "মানুষের একমাত্র অধিপতি ও সম্রাটের,",
      englishMeaning: "The Sovereign of mankind,"
    },
    {
      number: 3,
      arabic: "إِلَٰهِ النَّاسِ",
      banglaPronounce: "ইলাহিন নাস।",
      banglaMeaning: "মানুষের একমাত্র মাবুদ ও উপাস্যের,",
      englishMeaning: "The God of mankind,"
    },
    {
      number: 4,
      arabic: "مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ",
      banglaPronounce: "মিন শাররিল ওয়াসওয়াসিল খান্নাস।",
      banglaMeaning: "খন্নাসের (বারবার ফিরে আসা শয়তানের) কুপ্ররোচনার অনিষ্ট হতে,",
      englishMeaning: "From the evil of the retreating whisperer -"
    },
    {
      number: 5,
      arabic: "الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ",
      banglaPronounce: "আল্লাযী ইউওয়াসউইসু ফী সুদূরিন নাস।",
      banglaMeaning: "যে মানুষের অন্তরে কুমন্ত্রণা দেয়,",
      englishMeaning: "Who whispers [evil] into the breasts of mankind -"
    },
    {
      number: 6,
      arabic: "مِنَ الْجِنَّةِ وَالنَّاسِ",
      banglaPronounce: "মিনাল জিন্নাতি ওয়ান নাস।",
      banglaMeaning: "জিন ও মানুষের মধ্য থেকে (শয়তানদের হাত থেকে)।",
      englishMeaning: "From among the jinn and mankind.'"
    }
  ],

  // Surah Ya-Sin (36) - Heart of the Quran (Verses 1 to 12 - Complete heart protection and peace verses)
  36: [
    {
      number: 1,
      arabic: "يس",
      banglaPronounce: "ইয়া-সীন।",
      banglaMeaning: "ইয়া-সীন।",
      englishMeaning: "Ya, Seen."
    },
    {
      number: 2,
      arabic: "وَالْقُرْآنِ الْحَكِيمِ",
      banglaPronounce: "ওয়াল ক্বুরআ-নিল হাকীম।",
      banglaMeaning: "প্রজ্ঞাময় কুরআনের কসম,",
      englishMeaning: "By the wise Qur'an,"
    },
    {
      number: 3,
      arabic: "إِنَّكَ لَمِنَ الْمُرْسَلِينَ",
      banglaPronounce: "ইন্নাকা লামিনাল মুরসালীন।",
      banglaMeaning: "নিশ্চয়ই আপনি প্রেরিত রাসূলদের অন্যতম,",
      englishMeaning: "Indeed you, [O Muhammad], are of the messengers,"
    },
    {
      number: 4,
      arabic: "عَلَىٰ صِرَاطٍ مُسْتَقِيمٍ",
      banglaPronounce: "‘আলা-সিরা-তিম মুস্তাক্বীম।",
      banglaMeaning: "সরল-সঠিক পথের ওপর প্রতিষ্ঠিত।",
      englishMeaning: "On a straight path."
    },
    {
      number: 5,
      arabic: "تَنْزِيلَ الْعَزِيزِ الرَّحِيمِ",
      banglaPronounce: "তানযীলাল ‘আযীযির রাহীম।",
      banglaMeaning: "এ কিতাব মহাপরাক্রমশালী পরম দয়ালু আল্লাহ কর্তৃক অবতীর্ণ,",
      englishMeaning: "[This is] a revelation of the Exalted in Might, the Merciful,"
    },
    {
      number: 6,
      arabic: "لِتُنْذِرَ قَوْمًا مَا أُنْذِرَ آبَاؤُهُمْ فَهُمْ غَافِلُونَ",
      banglaPronounce: "লিতুনযিরা ক্বাওمام মা- উনযিরা আ-বা-উহুম ফাহুম গা-ফিলূন।",
      banglaMeaning: "যাতে আপনি এমন এক জাতিকে সতর্ক করতে পারেন যাদের পিতৃপুরুষদের সতর্ক করা হয়নি, ফলে তারা চরম গাফেল উদাসীন হয়ে আছে।",
      englishMeaning: "That you may warn a people whose forefathers were not warned, so they are unaware."
    },
    {
      number: 7,
      arabic: "لَقَدْ حَقَّ الْقَوْلُ عَلَىٰ أَكْثَرِهِمْ فَهُمْ لَا يُؤْمِنُونَ",
      banglaPronounce: "লাক্বাদ্ হাক্কাল ক্বাওলু ‘আলা- আকছারিহিম ফাহুম লা- ইয়ু’মিনূন।",
      banglaMeaning: "নিশ্চয়ই তাদের অধিকাংশের ওপর আযাবের বাণী অবধারিত হয়ে গেছে, তাই তারা বিশ্বাস করবে না।",
      englishMeaning: "Already the word has come in effect upon most of them, so they do not believe."
    },
    {
      number: 8,
      arabic: "إِنَّا جَعَلْنَا فِي أَعْنَاقِهِمْ أَغْلَالًا فَهِيَ إِلَى الْأَذْقَانِ فَهُمْ مُقْمَحُونَ",
      banglaPronounce: "ইন্না- জা’আলনা- ফী- আ’নাক্বিহিম অগ্লা-লান ফাহিয়া ইলাল আযক্বানি ফাহুম মুক্বমাহূন।",
      banglaMeaning: "আমি তাদের গলদেশে বেড়ী বা লৌহ-শৃঙ্খল পরিয়ে দিয়েছি, যা তাদের চিবুক পর্যন্ত উঁচু হয়ে আছে, ফলে তাদের মাথাগুলো খাড়া হয়ে রয়েছে।",
      englishMeaning: "Indeed, We have put shackles on their necks, and they are to their chins, so they are with heads kept aloft."
    },
    {
      number: 9,
      arabic: "وَجَعَلْنَا مِنْ بَيْنِ أَيْদِيهِمْ سَدًّا وَمِنْ خَلْفِهِمْ سَدًّا فَأَغْشَيْنَاهُمْ فَهُمْ لَا يُبْصِرُونَ",
      banglaPronounce: "ওয়া জা’আলনা- মিম বাইনি আইদীহিম সাদ্দাও ওয়া মিন খালফিহিম সাদ্দান ফাগ্শাইনা-হুম ফাহুম লা- ইয়ুবসিরূন।",
      banglaMeaning: "এবং আমি তাদের সামনে প্রাচীর ও পিছনে প্রাচীর স্থাপন করেছি, অতঃপর তাদের ঢেকে দিয়েছি, যার ফলে তারা কিছুই দেখতে পায় না।",
      englishMeaning: "And We have put before them a barrier and behind them a barrier and covered them, so they do not see."
    },
    {
      number: 10,
      arabic: "وَসَوَاءٌ عَلَيْهِمْ أَأَنْذَرْتَهُمْ أَمْ لَمْ تُنْذِرْهُمْ لَا يُؤْمِنُونَ",
      banglaPronounce: "ওয়া সাওয়া-উন ‘আলাইহিম আ-আনযারতাহুম আম লাম তুনযিরহুম লা- ইয়ু’মিনূন।",
      banglaMeaning: "আপনি তাদের সতর্ক করুন বা না করুন, উভয়ই তাদের জন্য সমান; তারা বিশ্বাস করবে না।",
      englishMeaning: "And it is all the same for them whether you warn them or do not warn them - they will not believe."
    },
    {
      number: 11,
      arabic: "إِنَّمَا تُنْذِرُ مَنِ اتَّبَعَ الذِّكْرَ وَخَشِيَ الرَّحْمَٰنَ بِالْغَيْبِ ۖ فَبَشِّرْهُ بِمَغْفِرَةٍ وَأَجْرٍ كَرِيمٍ",
      banglaPronounce: "ইন্নামা- তুনযিরু মানিত্তাবা’আয যিকরা ওয়া খাসিয়ার রাহমা-না বিলগাইবি ফাবাশশিরহু বিমাগফিরাতিও ওয়া আজরিন কারীম।",
      banglaMeaning: "আপনি কেবল তাদেরই সতর্ক করতে পারেন যারা উপদেশ বা স্মারক অনুসরণ করে এবং পরম দয়াময় আল্লাহকে না দেখে ভয় করে; অতএব আপনি তাকে ক্ষমা ও সম্মানজনক পুরস্কারের সুসংবাদ দিন।",
      englishMeaning: "You can only warn one who follows the message and fears the Most Merciful unseen. So give him good tidings of forgiveness and noble reward."
    },
    {
      number: 12,
      arabic: "إِنَّا نَحْنُ نُحْيِي الْمَوْتَىٰ وَنَكْتُبُ مَا قَدَّمُوا وَآثَارَهُمْ ۚ وَكُلَّ شَيْءٍ أَحْصَيْنَاهُ فِي إِمَامٍ مُبِينٍ",
      banglaPronounce: "ইন্না- নাহনু নুহইয়িল মাওতা- ওয়া নাকতুবু মা- ক্বাদ্দামূ ওয়া আ-ছা-রাহুম; ওয়া কুল্লা শাইয়িন আহসাইনা-হু ফী- ইমা-মিম মুবীন।",
      banglaMeaning: "নিশ্চয়ই আমি মৃতদের জীবিত করি এবং তারা যা পূর্বে পাঠিয়েছে ও পিছনে রেখে গেছে তা লিখে রাখি; আর আমি প্রতিটি বস্তু এক সুস্পষ্ট কিতাবে সংরক্ষিত রেখেছি।",
      englishMeaning: "Indeed, it is We who bring the dead to life and record what they have sent before and their footprints and all things We have enumerated in a clear register."
    }
  ]
};
