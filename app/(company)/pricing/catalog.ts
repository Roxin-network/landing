export const terms = [1, 3, 6, 12] as const;
export type Term = (typeof terms)[number];

const moduleDiscountPercent = 30;

export const modules = [
  {
    id: "core",
    title: "مدیریت خانهٔ بازی",
    guide: "/taranak/admission",
    guideSummary: "پذیرش کودکان، زمان بازی و تسویه با خانواده‌ها را یک‌جا مدیریت کنید.",
    description: "رزرو جشن‌ها و ثبت‌نام کلاس‌ها را یک‌جا مدیریت کنید",
    originalPrices: { 1: 0, 3: 11_500_000, 6: 22_000_000, 12: 44_000_000 },
    features: [
      "برای جشن‌های خصوصی و رویدادها رزرو بگیرید",
      "تعداد مهمان‌های هر جشن را ثبت و اصلاح کنید",
      "ثبت‌نام کلاس‌ها و دریافت شهریه را پیگیری کنید",
      "پروندهٔ مشتریان را ببینید و به‌روز کنید",
      "ساعت کاری و تنظیمات پایهٔ مجموعه را مدیریت کنید",
    ],
  },
  {
    id: "accounting",
    title: "حسابداری",
    guide: "/taranak/accounting",
    guideSummary: "دریافت‌ها و پرداخت‌ها را ثبت کنید و گردش مالی روزانه را ببینید.",
    description: "دریافت‌ها، پرداخت‌ها و تسویه‌ها را یک‌جا پیگیری کنید",
    originalPrices: { 1: 0, 3: 7_200_000, 6: 13_500_000, 12: 24_000_000 },
    features: [
      "دریافت‌ها و پرداخت‌ها را ثبت کنید و با طرف حساب تسویه کنید",
      "انتقال وجه بین حساب‌های مجموعه را ثبت کنید",
      "حساب‌های بانکی را مدیریت و حساب تسویه را مشخص کنید",
      "عملیات مالی روزانه و اعلان‌های حسابداری را مرور کنید",
      "اشتباه‌های ثبت مالی را با اصلاح سند برطرف کنید",
    ],
  },
  {
    id: "hr",
    title: "امور پرسنلی",
    description: "موجودی کالا و سوابق خرید و فروش را پیگیری کنید",
    originalPrices: { 1: 0, 3: 14_000_000, 6: 28_000_000, 12: 54_500_000 },
    features: [
      "موجودی کالا را ثبت، بررسی و اصلاح کنید",
      "فروشنده، فاکتور خرید و پرداخت آن را ثبت کنید",
      "فاکتور فروش را با قیمت و تخفیف دلخواه ثبت کنید",
      "سوابق فاکتورهای خرید و فروش را بررسی کنید",
      "برگشت کالا را ثبت و سابقهٔ آن را پیگیری کنید",
    ],
  },
  {
    id: "payroll",
    title: "حقوق و دستمزد",
    description: "حقوق کارکنان را از بررسی کارکرد تا تسویه پیگیری کنید",
    originalPrices: { 1: 30_000_000, 3: 80_000_000, 6: 140_000_000, 12: 250_000_000 },
    features: [
      "کارکرد را از فایل اکسل یا جدول شیفت وارد کنید",
      "ورود و خروج، اضافه‌کاری و مرخصی هر نفر را بررسی کنید",
      "حقوق را با فرمول هر کارمند محاسبه و ریز محاسبات را بررسی کنید",
      "فیش حقوقی و ریز محاسبات را چاپ کنید",
      "پرداخت‌های مرحله‌ای را ثبت کنید و ماندهٔ حقوق هر نفر را ببینید",
    ],
  },
] as const;

type CatalogModule = (typeof modules)[number];
export function modulePrice(module: CatalogModule, term: Term) {
  return module.originalPrices[term] * (100 - moduleDiscountPercent) / 100;
}

export const support = [
  { id: "standard", title: "عادی", details: "چت‌بات هوش مصنوعی و رفع خطاهای نرم‌افزار", annualPrice: 0 },
  { id: "gold", title: "طلایی", details: "رفع مشکل حداکثر تا ۱۲ ساعت پس از ثبت تیکت", annualPrice: 50_000_000 },
  { id: "vip", title: "VIP", details: "طبق توافق سطح خدمات، پاسخ اولیه حداکثر تا ۱ ساعت است. زمان رفع مشکل تضمین نمی‌شود.", annualPrice: 100_000_000 },
] as const;

function findSupport(id: unknown) {
  return support.find((tier) => tier.id === id);
}

export type ModuleId = CatalogModule["id"];
export type Selection = {
  term: Term;
  modules: ModuleId[];
  support: (typeof support)[number]["id"];
  baranak: boolean;
};

export function toggleModule(selection: Selection, id: ModuleId, enabled: boolean): Selection {
  if (enabled === selection.modules.includes(id)) return selection;
  if (id === "core" && !enabled) return { ...selection, modules: [], support: "standard" };
  if (id !== "core" && !selection.modules.includes("core")) return selection;
  return {
    ...selection,
    modules: enabled ? [...selection.modules, id] : selection.modules.filter((module) => module !== id),
  };
}

const numberFa = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 1 });
export const tomanAmount = (irr: number) => numberFa.format(irr / 10);
export const toman = (irr: number) => `${tomanAmount(irr)} تومان`;
export const termLabel = (term: Term) => `${numberFa.format(term)} ماه`;

export function quote(selection: Selection) {
  const supportTerm = selection.modules.includes("core") ? selection.term : undefined;
  const supportOptions = support.map((tier) => ({
    ...tier,
    price: tier.annualPrice === 0 ? 0
      : supportTerm ? Math.round((tier.annualPrice / 10) * supportTerm / 12) * 10 : null,
  }));
  const tier = supportOptions.find((option) => option.id === selection.support)!;
  const lines = modules.filter(({ id }) => selection.modules.includes(id)).map((module) => ({
    id: module.id, title: module.title, period: termLabel(selection.term), price: modulePrice(module, selection.term),
  }));
  const items = [
    ...lines,
    ...(selection.baranak ? [{
      id: "baranak", title: "انتشار در بارانک", period: "بدون هزینهٔ عضویت", price: 0,
    }] : []),
    ...(tier.price === null ? [] : [{
      id: tier.id,
      title: `پشتیبانی ${tier.title}`,
      period: supportTerm ? termLabel(supportTerm) : "رایگان",
      price: tier.price,
    }]),
  ];
  return {
    items,
    supportTerm,
    supportOptions,
    supportDetails: tier.details,
    totalIrr: items.reduce((total, item) => total + item.price, 0),
  };
}

export function parseSelection(value: unknown): Selection | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const input = value as Record<string, unknown>;
  const tier = findSupport(input.support);
  const term = terms.find((entry) => entry === input.term);
  if (!tier || !term || !Array.isArray(input.modules)) return null;
  if (input.baranak !== undefined && typeof input.baranak !== "boolean") return null;
  const selected: ModuleId[] = [];
  for (const id of input.modules) {
    const module = modules.find((entry) => entry.id === id);
    if (!module || selected.includes(module.id)) return null;
    selected.push(module.id);
  }
  if (!selected.includes("core") && (selected.length > 0 || tier.annualPrice > 0)) return null;
  return { term, modules: selected, support: tier.id, baranak: input.baranak !== false };
}

export function normalizeMobile(input: unknown) {
  if (typeof input !== "string" || input.length > 32) return null;
  const digits = input.trim().replace(/[۰-۹٠-٩]/g, (digit) =>
    String("۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩".indexOf(digit) % 10),
  );
  const mobile = digits.replace(/^(?:\+98|0098)/, "0");
  return /^09[0-9]{9}$/.test(mobile) ? mobile : null;
}
