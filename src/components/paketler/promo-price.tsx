type PromoPriceProps = {
  priceLabel: string;
  delayMs: number;
};

/**
 * Liste fiyatı çizilir, ardından 0 TL belirir.
 * Tek CSS animasyonu; kartın geri kalanını yeniden çizmez.
 */
export function PromoPrice({ priceLabel, delayMs }: PromoPriceProps) {
  return (
    <div
      className="promo-price relative h-[62px] w-[132px] shrink-0 text-right"
      style={{ ["--promo-delay" as string]: `${delayMs}ms` }}
    >
      <p className="promo-price-old absolute top-0 right-0 origin-top-right whitespace-nowrap text-[16px] font-extrabold tracking-tight text-[#0f2540]">
        <span className="relative inline-block">
          {priceLabel}
          <span className="promo-price-strike" aria-hidden />
        </span>
      </p>

      <div className="promo-price-zero absolute right-0 bottom-0 flex flex-col items-end">
        <p className="text-[22px] leading-none font-extrabold tracking-tight text-[#036AAF]">
          0 TL
        </p>
        <span className="mt-1 rounded px-1.5 py-px text-[9px] font-bold tracking-wide text-[#036AAF] bg-[#036AAF]/10">
          Kısa süreliğine
        </span>
      </div>
    </div>
  );
}
