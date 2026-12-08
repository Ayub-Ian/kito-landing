import { Button } from '@/components/Button';
import { SectionHeading } from '@/components/SectionHeading';

const integrationLabel = 'Kito connects your existing ePOS such as Odoo or Syrve directly to guest table payments';

function IntegrationDiagram() {
  return (
    <svg
      role="img"
      aria-label={integrationLabel}
      viewBox="0 0 560 280"
      fill="none"
      className="hidden h-auto w-full max-w-[560px] sm:block"
    >
      <g stroke="#CAC6BE" strokeWidth={1.5} strokeDasharray="4 4" strokeLinecap="round">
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
      </g>
      <g fill="#0E0E0F">
        <circle cx="384" cy="122" r="2.75" />
        <circle cx="408" cy="122" r="2.75" />
      </g>

      <text x="206" y="48" textAnchor="middle" fill="#0E0E0F" fontFamily="Inter, sans-serif" fontSize={10.5} fontWeight={600}>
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

      <circle cx="306" cy="122" r="62" fill="#EFECE4" opacity={0.5} />
      <circle cx="306" cy="122" r="48" fill="#EFECE4" />
      <circle cx="306" cy="122" r="22" stroke="#0E0E0F" strokeWidth={3.5} />
      <path d="M306 109 L319 122 L306 135 L293 122 Z" fill="#0E0E0F" />

      <rect x="432" y="34" width="112" height="176" rx="18" fill="#FFFFFF" stroke="#0E0E0F" strokeWidth={2} />
      <rect x="472" y="44" width="32" height="3.5" rx="1.75" fill="#E2DED5" />
      <text x="488" y="84" textAnchor="middle" fill="#5C5A54" fontFamily="Inter, sans-serif" fontSize={11} fontWeight={500}>
        Table 12
      </text>
      <text x="488" y="110" textAnchor="middle" fill="#0E0E0F" fontFamily="Inter, sans-serif" fontSize={13.5} fontWeight={600}>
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

function IntegrationDiagramVertical() {
  return (
    <svg
      role="img"
      aria-label={integrationLabel}
      viewBox="0 0 320 420"
      fill="none"
      className="block h-auto w-full max-w-[320px] sm:hidden"
    >
      <g stroke="#CAC6BE" strokeWidth={1.5} strokeDasharray="4 4" strokeLinecap="round">
        <path d="M48 44 V76 H272 V44 M160 76 V108 M160 232 V262" />
      </g>

      <circle cx="160" cy="92" r="2.75" fill="#0A7454" />
      <circle cx="160" cy="246" r="2.75" fill="#0E0E0F" />

      <text x="172" y="96" fill="#0E0E0F" fontFamily="Inter, sans-serif" fontSize={10.5} fontWeight={600}>
        Orders in
      </text>
      <text x="172" y="250" fill="#5C5A54" fontFamily="Inter, sans-serif" fontSize={10.5} fontWeight={500}>
        Payments back
      </text>

      <rect x="0" y="0" width="96" height="44" rx="12" fill="#FFFFFF" stroke="#E2DED5" strokeWidth={1} />
      <text x="48" y="27" textAnchor="middle" fill="#0E0E0F" fontFamily="Inter, sans-serif" fontSize={13} fontWeight={600}>
        Odoo
      </text>

      <rect x="112" y="0" width="96" height="44" rx="12" fill="#FFFFFF" stroke="#E2DED5" strokeWidth={1} />
      <text x="160" y="27" textAnchor="middle" fill="#0E0E0F" fontFamily="Inter, sans-serif" fontSize={13} fontWeight={600}>
        Syrve
      </text>

      <rect x="224" y="0" width="96" height="44" rx="12" fill="#FFFFFF" stroke="#E2DED5" strokeWidth={1} />
      <text x="272" y="27" textAnchor="middle" fill="#0E0E0F" fontFamily="Inter, sans-serif" fontSize={13} fontWeight={600}>
        Your ePOS
      </text>

      <circle cx="160" cy="170" r="62" fill="#EFECE4" opacity={0.5} />
      <circle cx="160" cy="170" r="48" fill="#EFECE4" />
      <circle cx="160" cy="170" r="22" stroke="#0E0E0F" strokeWidth={3.5} />
      <path d="M160 157 L173 170 L160 183 L147 170 Z" fill="#0E0E0F" />

      <rect x="104" y="262" width="112" height="150" rx="18" fill="#FFFFFF" stroke="#0E0E0F" strokeWidth={2} />
      <text x="160" y="296" textAnchor="middle" fill="#5C5A54" fontFamily="Inter, sans-serif" fontSize={11} fontWeight={500}>
        Table 12
      </text>
      <text x="160" y="322" textAnchor="middle" fill="#0E0E0F" fontFamily="Inter, sans-serif" fontSize={13.5} fontWeight={600}>
        KES 4,500
      </text>
      <line x1="124" y1="338" x2="196" y2="338" stroke="#E2DED5" strokeWidth={1} />
      <rect x="120" y="352" width="80" height="28" rx="14" fill="#0A7454" />
      <text x="160" y="370" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize={11.5} fontWeight={600}>
        Pay
      </text>
    </svg>
  );
}

export function IntegrationBand() {
  return (
    <section className="w-full border-y border-border bg-surface py-16 md:py-20 lg:py-section-lg">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-gutter-xl px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="flex flex-col items-start gap-gutter-md lg:col-span-5">
          <SectionHeading
            eyebrow="Integrations"
            description="Orders flow in, payments post back. No new hardware, no switching systems."
          >
            Works with the ePOS you already use.
          </SectionHeading>
          <Button href="/contact" className="mt-gutter-xs w-fit">
            Talk to us
          </Button>
        </div>

        <div className="flex w-full justify-center lg:col-span-7 lg:justify-end">
          <IntegrationDiagram />
          <IntegrationDiagramVertical />
        </div>
      </div>
    </section>
  );
}
