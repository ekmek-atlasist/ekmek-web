/**
 * İlan paketleri. Tanıtım döneminde ödeme kapalı; ücretli döneme
 * geçişte price doldurulup PAYMENTS_ENABLED açılır.
 */

export const PAYMENTS_ENABLED = false;

/** Ödeme ekranında gösterilen KDV oranı. */
export const VAT_RATE = 0.2;

export type PlanFeature = {
  label: string;
  value: string;
  muted?: boolean;
};

export type Plan = {
  id: string;
  title: string;
  tagline: string;
  features: PlanFeature[];
  highlighted: boolean;
  /** Kartta çizilecek liste fiyatı. Ücretsiz planda yok. */
  listPriceLabel: string | null;
  /** Ödeme tutarı. Tanıtım döneminde null. */
  price: number | null;
  currency: "TRY";
  period: "monthly" | "yearly" | null;
};

export const PLANS: Plan[] = [
  {
    id: "ucretsiz",
    title: "Ücretsiz",
    tagline: "Denemek için",
    features: [
      { label: "Haftalık beğeni", value: "5 beğeni" },
      { label: "Reklam", value: "Her 5 kaydırmada bir" },
      { label: "Haftalık mesaj", value: "1 mesaj" },
      { label: "Aylık ilan", value: "1 ilan" },
      { label: "Aylık acil ilan", value: "Yok", muted: true },
    ],
    highlighted: false,
    listPriceLabel: null,
    price: null,
    currency: "TRY",
    period: null,
  },
  {
    id: "ceyrek",
    title: "Çeyrek Ekmek",
    tagline: "Ara sıra ilan verenler için",
    features: [
      { label: "Haftalık beğeni", value: "10 beğeni" },
      { label: "Reklam", value: "Reklam yok" },
      { label: "Haftalık mesaj", value: "5 mesaj" },
      { label: "Aylık ilan", value: "2 ilan" },
      { label: "Aylık acil ilan", value: "1 acil ilan" },
    ],
    highlighted: false,
    listPriceLabel: "49.99 TL",
    price: null,
    currency: "TRY",
    period: null,
  },
  {
    id: "yarim",
    title: "Yarım Ekmek",
    tagline: "Düzenli eleman arayanlar için",
    features: [
      { label: "Haftalık beğeni", value: "25 beğeni" },
      { label: "Reklam", value: "Reklam yok" },
      { label: "Haftalık mesaj", value: "15 mesaj" },
      { label: "Aylık ilan", value: "5 ilan" },
      { label: "Aylık acil ilan", value: "5 acil ilan" },
    ],
    highlighted: false,
    listPriceLabel: "149.99 TL",
    price: null,
    currency: "TRY",
    period: null,
  },
  {
    id: "firin-dolusu",
    title: "Fırın Dolusu",
    tagline: "Kesintisiz eleman arayanlar için",
    features: [
      { label: "Haftalık beğeni", value: "Sınırsız beğeni" },
      { label: "Reklam", value: "Reklam yok" },
      { label: "Haftalık mesaj", value: "Sınırsız mesaj" },
      { label: "Aylık ilan", value: "Sınırsız ilan" },
      { label: "Aylık acil ilan", value: "Sınırsız acil ilan" },
    ],
    highlighted: true,
    listPriceLabel: "999.99 TL",
    price: null,
    currency: "TRY",
    period: null,
  },
];

export function getPlanById(id: string | null | undefined): Plan | null {
  if (!id) return null;
  return PLANS.find((plan) => plan.id === id) ?? null;
}

/** Fiyat girilmediği sürece tutar yerine tire gösterilir. */
export function formatPlanAmount(
  amount: number | null,
  currency: Plan["currency"],
): string {
  if (amount === null) return "—";

  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency,
  }).format(amount);
}
