export const terms = [1, 3, 6, 12] as const;
export type Term = (typeof terms)[number];

const payrollDiscountPercent = 30;
const discountedPayrollPrice = (baseIrr: number) => baseIrr * (100 - payrollDiscountPercent) / 100;
const payrollOriginalPrices = { 1: 30_000_000, 3: 80_000_000, 6: 140_000_000, 12: 250_000_000 } as const;

export const modules = [
  {
    id: "core",
    title: "مدیریت خانهٔ بازی",
    guide: "/taranak/admission",
    guideSummary: "پذیرش کودکان، زمان بازی و تسویه با خانواده‌ها را یک‌جا مدیریت کنید.",
    description: "رزرو جشن‌ها و ثبت‌نام کلاس‌ها را یک‌جا مدیریت کنید",
    prices: { 1: 0, 3: 11_500_000, 6: 22_000_000, 12: 44_000_000 },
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
    prices: { 1: 0, 3: 7_200_000, 6: 13_500_000, 12: 24_000_000 },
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
    prices: { 1: 0, 3: 14_000_000, 6: 28_000_000, 12: 54_500_000 },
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
    originalPrices: payrollOriginalPrices,
    prices: {
      1: discountedPayrollPrice(payrollOriginalPrices[1]),
      3: discountedPayrollPrice(payrollOriginalPrices[3]),
      6: discountedPayrollPrice(payrollOriginalPrices[6]),
      12: discountedPayrollPrice(payrollOriginalPrices[12]),
    },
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
type PricedModule = Exclude<CatalogModule, { prices: null }>;
export function isPricedModule(module: CatalogModule): module is PricedModule {
  return module.prices !== null;
}

const pricedModules = modules.filter(isPricedModule);

export const support = [
  { id: "standard", title: "عادی", response: "حداکثر ۱ هفتهٔ کاری", price: 0 },
  { id: "gold", title: "طلایی", response: "حداکثر ۳ روز کاری", price: 50_000_000 },
  { id: "vip", title: "VIP", response: "حداکثر ۲۴ ساعت", price: 100_000_000 },
  { id: "cip", title: "CIP", response: "حداکثر ۳ ساعت", price: null },
] as const;

type PricedSupport = Extract<(typeof support)[number], { price: number }>;

function findPricedSupport(id: unknown) {
  return support.find((tier): tier is PricedSupport => tier.id === id && tier.price !== null);
}

export type ModuleId = PricedModule["id"];
export type Selection = {
  modules: Partial<Record<ModuleId, Term>>;
  support: PricedSupport["id"];
};

function fitsCoreTerm(term: Term, coreTerm: Term | undefined) {
  return term <= (coreTerm ?? 0);
}

export function availableModuleTerms(selected: Selection["modules"], id: ModuleId) {
  return id === "core" ? terms : terms.filter((term) => fitsCoreTerm(term, selected.core));
}

export function updateModuleTerm(selected: Selection["modules"], id: ModuleId, term?: Term) {
  const adjusted: string[] = [];
  if (id !== "core" && term && !fitsCoreTerm(term, selected.core)) return { selected, adjusted };

  const next = { ...selected };
  if (term) next[id] = term;
  else delete next[id];

  if (id === "core") {
    for (const module of pricedModules) {
      const currentTerm = next[module.id];
      if (module.id === "core" || !currentTerm || fitsCoreTerm(currentTerm, term)) continue;
      if (term) next[module.id] = term;
      else delete next[module.id];
      adjusted.push(module.title);
    }
  }
  return { selected: next, adjusted };
}

const numberFa = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 1 });
export const tomanAmount = (irr: number) => numberFa.format(irr / 10);
export const toman = (irr: number) => `${tomanAmount(irr)} تومان`;
export const termLabel = (term: Term) => `${numberFa.format(term)} ماه`;

export function quote(selection: Selection) {
  const lines = pricedModules.flatMap((module) => {
    const term = selection.modules[module.id];
    return term ? [{ id: module.id, title: module.title, period: termLabel(term), price: module.prices[term] }] : [];
  });
  const tier = findPricedSupport(selection.support)!;
  const items = [
    ...lines,
    { id: "baranak", title: "انتشار در بارانک", period: "بدون هزینهٔ عضویت", price: 0 },
    { id: tier.id, title: `پشتیبانی ${tier.title}`, period: tier.price ? "یک سال" : "همیشه رایگان", price: tier.price },
  ];
  return {
    items,
    supportResponse: tier.response,
    totalIrr: items.reduce((total, item) => total + item.price, 0),
    needsCore: pricedModules.some(({ id }) => {
      const term = selection.modules[id];
      return id !== "core" && term !== undefined && !fitsCoreTerm(term, selection.modules.core);
    }),
  };
}

export function parseSelection(value: unknown): Selection | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const input = value as Record<string, unknown>;
  const tier = findPricedSupport(input.support);
  if (!tier || !input.modules || typeof input.modules !== "object" || Array.isArray(input.modules)) return null;
  const selected: Selection["modules"] = {};
  for (const [id, term] of Object.entries(input.modules)) {
    const module = pricedModules.find((entry) => entry.id === id);
    const validTerm = terms.find((entry) => entry === term);
    if (!module || !validTerm) return null;
    selected[module.id] = validTerm;
  }
  return { modules: selected, support: tier.id };
}

export function normalizeMobile(input: unknown) {
  if (typeof input !== "string" || input.length > 32) return null;
  const digits = input.trim().replace(/[۰-۹٠-٩]/g, (digit) =>
    String("۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩".indexOf(digit) % 10),
  );
  const mobile = digits.replace(/^(?:\+98|0098)/, "0");
  return /^09[0-9]{9}$/.test(mobile) ? mobile : null;
}
