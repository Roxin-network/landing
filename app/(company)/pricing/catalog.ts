import features from "./plan-features.json";
import prices from "./plan-prices.json";

export const managementTrialLabel = "آزمایش یک‌ماههٔ مدیریت ترانک";

const tiers = [
  { id: "free", title: "رایگان" },
  { id: "standard", title: "پایه" },
  { id: "pro", title: "استاندارد" },
  { id: "lifetime", title: "حرفه‌ای" },
] as const;

export function discountedPrice(priceIrr: number | null, discount: number) {
  if (typeof discount !== "number" || !Number.isFinite(discount) || discount < 0 || discount > 1 ||
      (priceIrr !== null && (!Number.isSafeInteger(priceIrr) || priceIrr < 0))) {
    throw new Error("Invalid plan pricing: use a non-negative integer price in rial or null, and a discount from 0 to 1.");
  }
  return priceIrr === null ? null : Math.round(priceIrr * (1 - discount));
}

export const plans = tiers.map((tier, index) => {
  const { priceIrr, discount } = prices[tier.id];
  return {
    ...tier,
    previousTitle: index > 0 ? tiers[index - 1].title : null,
    originalIrr: priceIrr,
    totalIrr: discountedPrice(priceIrr, discount),
    features: features[tier.id],
  };
});

export type Plan = (typeof plans)[number];
export const findPlan = (id: unknown) => plans.find((plan) => plan.id === id);

const numberFa = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 1 });
export const tomanAmount = (irr: number) => numberFa.format(irr / 10);
export const toman = (irr: number) => `${tomanAmount(irr)} تومان`;

export function normalizeMobile(input: unknown) {
  if (typeof input !== "string" || input.length > 32) return null;
  const digits = input.trim().replace(/[۰-۹٠-٩]/g, (digit) =>
    String("۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩".indexOf(digit) % 10),
  );
  const mobile = digits.replace(/^(?:\+98|0098)/, "0");
  return /^09[0-9]{9}$/.test(mobile) ? mobile : null;
}
