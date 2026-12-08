import { Button } from '@/components/Button';
import { SectionHeading } from '@/components/SectionHeading';

function IntegrationDiagram() {
  return (
    <svg
      role="img"
      aria-label="Kito connects your existing ePOS such as Odoo or Syrve directly to guest table payments"
      viewBox="0 0 560 280"
      fill="none"
      className="h-auto w-full max-w-[560px]"
    >
      <g stroke="#0A7454" strokeWidth={1.5} strokeDasharray="4 4" strokeLinecap="round">
        <path d="M156 64 C204 64 212 108 256 108" />
        <path d="M156 122 L254 122" />
        <path d="M156 180 C204 180 212 136 256 136" />
        <path d="M358 122 L430 122" />
      </g>

      <g fill="#0A7454">
        <circle cx="186" cy="70" r="2.75" />
        <circle cx="222" cy="96" r="2.75" />
        <circle cx="205" cy="122" r="2.75" />
        <circle cx="186" cy="174" r="2.75" />
        <circle cx="222" cy="148" r="2.75" />
        <circle cx="384" cy="122" r="2.75" />
        <circle cx="408" cy="122" r="2.75" />
      </g>

      <text x="206" y="48" textAnchor="middle" fill="#0A7454" fontFamily="Inter, sans-serif" fontSize={10.5} fontWeight={600}>
        Orders in →
      </text>
      <text x="206" y="206" textAnchor="middle" fill="#5C5A54" fontFamily="Inter, sans-serif" fontSize={10.5} fontWeight={500}>
        ← Payments back
      </text>

      <rect x="16" y="42" width="140" height="44" rx="12" fill="#FFFFFF" stroke="#E2DED5" strokeWidth={1} />
      <circle cx="38" cy="64" r="6" stroke="#5C5A54" strokeWidth={1.6} />
      <circle cx="48" cy="64" r="3.5" stroke="#5C5A54" strokeWidth={1.6} />
      <text x="64" y="68" fill="#0E0E0F" fontFamily="Inter, sans-serif" fontSize={13} fontWeight={600}>
        Odoo
      </text>

      <rect x="16" y="100" width="140" height="44" rx="12" fill="#FFFFFF" stroke="#E2DED5" strokeWidth={1} />
      <rect x="33" y="114" width="14" height="14" rx="3" stroke="#5C5A54" strokeWidth={1.6} />
      <path d="M37 121 H43" stroke="#5C5A54" strokeWidth={1.6} strokeLinecap="round" />
      <text x="64" y="126" fill="#0E0E0F" fontFamily="Inter, sans-serif" fontSize={13} fontWeight={600}>
        Syrve
      </text>

      <rect x="16" y="158" width="140" height="44" rx="12" fill="#FFFFFF" stroke="#E2DED5" strokeWidth={1} />
      <rect x="32" y="172" width="16" height="11" rx="2" stroke="#5C5A54" strokeWidth={1.6} />
      <path d="M40 183 V187 M36 187 H44" stroke="#5C5A54" strokeWidth={1.6} strokeLinecap="round" />
      <text x="64" y="184" fill="#0E0E0F" fontFamily="Inter, sans-serif" fontSize={13} fontWeight={600}>
        Your ePOS
      </text>

      <text x="86" y="228" textAnchor="middle" fill="#5C5A54" fontFamily="Inter, sans-serif" fontSize={11} fontWeight={500}>
        + more on request
      </text>

      <circle cx="306" cy="122" r="62" fill="#E6F4ED" opacity={0.5} />
      <circle cx="306" cy="122" r="48" fill="#E6F4ED" />
      <circle cx="306" cy="122" r="22" stroke="#0A7454" strokeWidth={3.5} />
      <path d="M306 109 L319 122 L306 135 L293 122 Z" fill="#0A7454" />

      <rect x="432" y="34" width="112" height="176" rx="18" fill="#FFFFFF" stroke="#0E0E0F" strokeWidth={2} />
      <rect x="472" y="44" width="32" height="3.5" rx="1.75" fill="#E2DED5" />
      <text x="488" y="84" textAnchor="middle" fill="#5C5A54" fontFamily="Inter, sans-serif" fontSize={11} fontWeight={500}>
        Table 12
      </text>
      <text x="488" y="110" textAnchor="middle" fill="#0E0E0F" fontFamily="Unbounded, sans-serif" fontSize={13.5} fontWeight={600}>
        KES 4,500
      </text>
      <line x1="450" y1="130" x2="526" y2="130" stroke="#E2DED5" strokeWidth={1} />
      <rect x="454" y="152" width="68" height="28" rx="14" fill="#0A7454" />
      <text x="488" y="170" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize={11.5} fontWeight={600}>
        Pay
      </text>
    </svg>
  );
}

export function IntegrationBand() {
  return (
    <section className="w-full border-y border-border bg-surface py-section-lg">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-gutter-xl px-gutter-lg md:px-gutter-xl lg:grid-cols-12">
        <div className="flex flex-col items-start gap-gutter-md lg:col-span-5">
          <SectionHeading>Works with the ePOS you already use.</SectionHeading>
          <p className="font-body text-body-lg text-pretty text-ink-secondary">
            Orders flow in, payments post back. No new hardware, no switching systems.
          </p>
          <Button href="/contact" className="mt-gutter-xs w-fit">
            Talk to us
          </Button>
        </div>

        <div className="flex justify-center lg:col-span-7 lg:justify-end">
          <IntegrationDiagram />
        </div>
      </div>
    </section>
  );
}
