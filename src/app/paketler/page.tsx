"use client";

import { Clock, Loader2 } from "lucide-react";
import { PromoPrice } from "@/components/paketler/promo-price";
import { PLANS } from "@/lib/data/plans";
import { useCorporateGuard } from "@/lib/auth/use-corporate-guard";

export default function PaketlerPage() {
  const guardStatus = useCorporateGuard();

  if (guardStatus === "checking") {
    return (
      <div className="flex min-h-0 flex-1 items-center justify-center bg-[#f7f8fa] py-16">
        <Loader2 className="size-8 animate-spin text-[#036AAF]" aria-hidden />
      </div>
    );
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-[#f7f8fa]">
      <main className="mx-auto w-full max-w-5xl flex-1 p-4 sm:p-6 lg:p-8">
        <h1 className="text-2xl font-bold text-[#0f2540]">Paketler</h1>

        <section className="mt-6 rounded-2xl bg-gradient-to-br from-[#036AAF] to-[#0f2540] p-5 text-white shadow-sm sm:p-6">
          <div className="flex items-center gap-2.5">
            <Clock className="size-6 shrink-0 text-[#9ad4ff]" aria-hidden />
            <h2 className="text-2xl font-bold tracking-tight sm:text-[28px]">
              Yakında
            </h2>
          </div>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85">
            Paketler daha açılmadı. O zamana kadar ilan vermek ücretsiz. Açılınca
            haklar aşağıda yazdığı gibi olacak.
          </p>
        </section>

        <p className="mt-8 text-[11px] font-semibold tracking-[0.14em] text-[#036AAF]/70">
          PAKETLER
        </p>

        <div className="mt-3 grid gap-4 md:grid-cols-2">
          {PLANS.map((plan, index) => (
            <article
              key={plan.id}
              className={`flex flex-col rounded-2xl bg-white p-5 ${
                plan.highlighted
                  ? "border-2 border-[#036AAF]/55 shadow-sm"
                  : "border border-[#036AAF]/20 shadow-sm"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-bold tracking-tight text-[#0f2540]">
                      {plan.title}
                    </h3>
                    {plan.highlighted ? (
                      <span className="rounded bg-[#036AAF] px-1.5 py-0.5 text-[9px] font-bold tracking-[0.08em] text-white">
                        EN AVANTAJLI
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1 text-xs text-neutral-500">{plan.tagline}</p>
                </div>

                {plan.listPriceLabel ? (
                  <PromoPrice
                    priceLabel={plan.listPriceLabel}
                    delayMs={520 + index * 140}
                  />
                ) : null}
              </div>

              <div className="mt-4 flex-1 space-y-2.5 border-t border-neutral-100 pt-4">
                {plan.features.map((feature) => (
                  <div
                    key={feature.label}
                    className="flex items-start justify-between gap-3 text-[13px] leading-snug"
                  >
                    <span className="text-neutral-500">{feature.label}</span>
                    <span
                      className={`shrink-0 text-right font-semibold ${
                        feature.muted
                          ? "text-neutral-400"
                          : plan.highlighted
                            ? "text-[#036AAF]"
                            : "text-[#0f2540]"
                      }`}
                    >
                      {feature.value}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-neutral-200/80 bg-neutral-50 py-3 text-sm font-semibold text-neutral-500">
                <Clock className="size-3.5" aria-hidden />
                Yakında
              </p>
            </article>
          ))}
        </div>

        <p className="mt-8 text-center text-sm leading-relaxed text-neutral-400">
          Paketler açılmadan önce haber vereceğiz. O güne kadar ilan yayınlamak
          ücretsiz kalır.
        </p>
      </main>
    </div>
  );
}
