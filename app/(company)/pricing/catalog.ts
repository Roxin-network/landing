export const terms = [1, 3, 6, 12] as const;
export type Term = (typeof terms)[number];

export const modules = [
  {
    id: "core",
    title: "مدیریت خانهٔ بازی",
    guide: "/taranak/admission",
    description: "رزرو جشن و رویداد، ثبت‌نام کلاس و مدیریت اطلاعات مشتریان",
    prices: { 1: 5_500_000, 3: 11_500_000, 6: 22_000_000, 12: 44_000_000 },
    features: [
      ["تعداد مهمان‌های جشن", "تعداد واقعی مهمان‌ها را ثبت کنید و اگر تغییر کرد، همان رزرو را اصلاح کنید."],
      ["رزرو جشن خصوصی", "زمان جشن هر خانواده را ثبت کنید تا رزروهای مجموعه با هم تداخل پیدا نکنند."],
      ["ثبت‌نام کلاس و شهریه", "ثبت‌نام کودک و دریافت شهریه را در یک روند پیگیری کنید."],
      ["مدیریت مشتریان", "اطلاعات مشتری را ثبت و در صورت تغییر به‌روز کنید."],
      ["مشاهدهٔ مشتریان", "اطلاعات ثبت‌شدهٔ هر مشتری را بدون تغییر در پرونده ببینید."],
      ["مدیریت تعاریف پایه", "تنظیمات پایه‌ای را که در کار روزانه استفاده می‌شوند، ثبت یا اصلاح کنید."],
      ["مشاهدهٔ تعاریف پایه", "قبل از ثبت عملیات، تنظیمات پایهٔ مجموعه را بررسی کنید."],
      ["رزرو رویداد", "رزرو خانواده‌ها برای رویدادهای مجموعه را ثبت کنید."],
      ["ویرایش ساعات کاری", "وقتی برنامهٔ کاری عوض می‌شود، ساعت‌های مجموعه را به‌روز کنید."],
      ["مشاهدهٔ ساعات کاری", "پیش از هماهنگی با خانواده‌ها، ساعت‌های ثبت‌شده را ببینید."],
    ],
  },
  {
    id: "accounting",
    title: "حسابداری",
    guide: "/taranak/accounting",
    description: "پیگیری دریافت‌ها، پرداخت‌ها و تسویهٔ حساب‌ها",
    prices: { 1: 2_700_000, 3: 7_200_000, 6: 13_500_000, 12: 24_000_000 },
    features: [
      ["اصلاح سند", "اشتباه‌های ثبت مالی را از طریق اصلاح سند پیگیری کنید."],
      ["اعلان‌های حسابداری", "اعلان‌های مرتبط با کارهای حسابداری را در یک جا ببینید."],
      ["پرداخت به طرف حساب", "پرداخت به فروشنده یا طرف حساب را ثبت کنید تا سابقهٔ پرداخت مشخص باشد."],
      ["مشاهدهٔ دریافت‌ها", "بررسی کنید چه مبالغی از مشتری یا طرف حساب دریافت شده است."],
      ["دریافت وجه و تسویه", "دریافت وجه را ثبت کنید و حساب طرف مقابل را تسویه کنید."],
      ["انتقال بین حساب‌ها", "جابجایی وجه بین حساب‌های مجموعه را جدا از درآمد یا هزینه ثبت کنید."],
      ["مدیریت حساب‌های بانکی", "حساب‌های بانکی مورد استفادهٔ مجموعه را تعریف و به‌روز کنید."],
      ["مشاهدهٔ حساب‌های بانکی", "برای بررسی عملیات مالی، حساب‌های ثبت‌شدهٔ مجموعه را ببینید."],
      ["تنظیم حساب تسویه", "حسابی را که برای تسویه استفاده می‌کنید، مشخص کنید."],
      ["مشاهدهٔ عملیات مالی روزانه", "در پایان روز، عملیات مالی ثبت‌شدهٔ مجموعه را مرور کنید."],
    ],
  },
  {
    id: "hr",
    title: "امور پرسنلی",
    description: "ثبت موجودی، فاکتورهای خرید و فروش و برگشت کالا",
    prices: { 1: 4_900_000, 3: 14_000_000, 6: 28_000_000, 12: 54_500_000 },
    features: [
      ["ثبت و اصلاح موجودی", "تعداد اولیهٔ کالا را ثبت کنید و اختلاف شمارش را اصلاح کنید."],
      ["مشاهدهٔ موجودی کالا", "پیش از فروش یا سفارش مجدد، موجودی ثبت‌شده را بررسی کنید."],
      ["تعریف طرف حساب در خرید", "هنگام خرید، فروشنده را به‌عنوان طرف حساب ثبت کنید."],
      ["ثبت فاکتور و پرداخت خرید", "مبلغ خرید کالا و پرداخت به فروشنده را ثبت کنید."],
      ["مشاهدهٔ فاکتورهای خرید", "برای پیگیری خرید قبلی، فاکتور ثبت‌شده را پیدا کنید."],
      ["ثبت فاکتور فروش", "برای کالاهای فروخته‌شده فاکتور ثبت کنید."],
      ["تغییر قیمت و تخفیف فروش", "قیمت یا تخفیف فروش را هنگام ثبت فاکتور تنظیم کنید."],
      ["مشاهدهٔ فاکتور فروش", "اگر مشتری دربارهٔ خرید قبلی سؤال داشت، فاکتور را بررسی کنید."],
      ["ثبت برگشت کالا", "مرجوعی کالا را جدا از فروش اصلی ثبت کنید."],
      ["مشاهدهٔ برگشت کالا", "سابقهٔ کالاهای برگشتی را برای پیگیری مرجوعی ببینید."],
    ],
  },
] as const;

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

type ModuleId = (typeof modules)[number]["id"];
export type Selection = {
  modules: Partial<Record<ModuleId, Term>>;
  support: PricedSupport["id"];
};

const numberFa = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 1 });
export const toman = (irr: number) => `${numberFa.format(irr / 10)} تومان`;
export const termLabel = (term: Term) => `${numberFa.format(term)} ماه`;

export function quote(selection: Selection) {
  const lines = modules.flatMap((module) => {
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
    needsCore: lines.some(({ id }) => id !== "core" && selection.modules[id]! > (selection.modules.core ?? 0)),
  };
}

export function parseSelection(value: unknown): Selection | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const input = value as Record<string, unknown>;
  const tier = findPricedSupport(input.support);
  if (!tier || !input.modules || typeof input.modules !== "object" || Array.isArray(input.modules)) return null;
  const selected: Selection["modules"] = {};
  for (const [id, term] of Object.entries(input.modules)) {
    const module = modules.find((entry) => entry.id === id);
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
