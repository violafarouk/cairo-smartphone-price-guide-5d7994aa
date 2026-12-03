export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
}

const PHONE_ESTIMATES: Array<{
  keywords: string[];
  label: string;
  range: string;
  tip: string;
}> = [
  {
    keywords: ["ايفون 13", "آيفون 13", "iphone 13"],
    label: "آيفون 13 مستعمل (128 جيجا)",
    range: "22,000 – 26,000 جنيه",
    tip: "تأكد إن البطارية فوق 85%، والـ Face ID و True Tone شغالين بدون تغيير شاشة.",
  },
  {
    keywords: ["ايفون 15", "آيفون 15", "iphone 15"],
    label: "آيفون 15 برو ماكس مستعمل",
    range: "46,000 – 53,000 جنيه",
    tip: "لو السعر أقل من 44,000 جنيه راجع حالة البطارية والعلبة والضمان وتأكد إنه مش مفتوح.",
  },
  {
    keywords: ["a54", "إيه 54", "ايه 54"],
    label: "سامسونج Galaxy A54 مستعمل",
    range: "12,500 – 15,000 جنيه",
    tip: "الأجهزة اللي معاها علبة وشاحن أصلي بتتباع قريب من الحد الأعلى للنطاق.",
  },
  {
    keywords: ["a55", "إيه 55", "ايه 55"],
    label: "سامسونج Galaxy A55 مستعمل",
    range: "16,500 – 19,500 جنيه",
    tip: "افحص الشاشة ضد التطبيع وجرب الكاميرات والشحن السريع قبل الدفع.",
  },
  {
    keywords: ["a56", "إيه 56", "ايه 56"],
    label: "سامسونج Galaxy A56 مستعمل (256 جيجا)",
    range: "19,500 – 23,000 جنيه",
    tip: "متوسط السوق الحالي حوالي 21,000 جنيه حسب الحالة والضمان.",
  },
  {
    keywords: ["s24", "اس 24", "إس 24"],
    label: "سامسونج S24 Ultra مستعمل",
    range: "38,000 – 45,000 جنيه",
    tip: "راجع قلم الـ S-Pen وعدسات التقريب وتأكد من وجود فاتورة أو ضمان محلي.",
  },
];

export function buildMarketReply(question: string): string {
  const normalized = question.toLowerCase();
  const match = PHONE_ESTIMATES.find((entry) =>
    entry.keywords.some((kw) => normalized.includes(kw)),
  );

  if (match) {
    return `السعر العادل لـ ${match.label} في السوق المصري حالياً بيتراوح بين ${match.range} حسب الحالة والبطارية. ${match.tip}`;
  }

  if (normalized.includes("ميزانية") || normalized.includes("ترشيح") || normalized.includes("رشح")) {
    return "اكتبلي ميزانيتك التقريبية وأهم أولوية عندك (كاميرا، بطارية، أو ألعاب) وهقترحلك أنسب موبايلات مستعملة في السوق المصري دلوقتي.";
  }

  return "للحصول على تقدير أدق، اكتب اسم الموديل والمساحة وحالة الجهاز (مثلاً: سامسونج A55 256 جيجا بحالة كسر زيرو). وكقاعدة عامة قبل الدفع: افحص الشاشة، البطارية، الشبكة، والـ IMEI وتأكد إن السعر ضمن متوسط إعلانات السوق.";
}