import type { SVGProps } from 'react'

export function BrandLogo({
  className = '',
  markOnly = false,
  ...props
}: { className?: string; markOnly?: boolean } & SVGProps<SVGSVGElement>) {
  if (markOnly) {
    return (
      <svg viewBox="0 0 96 96" className={className} aria-hidden="true" {...props}>
        <path d="M8 46 44 26v16L24 53v18L8 62V46Z" fill="#0A2A66" />
        <path d="M8 46 44 26v6L16 45v17l-8-4V46Z" fill="#123C8C" />
        <path d="M88 50 52 70V54l20-11V25l16 9v16Z" fill="#19C3A5" />
        <path d="M88 50 52 70v-6l28-15V32l8 4v14Z" fill="#0FB392" />
        <path d="M44 26 60 17v11l-16 9V26Z" fill="#22D3B4" />
        <path d="M52 42 68 33v11l-16 9V42Z" fill="#19C3A5" />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 380 96"
      className={className}
      role="img"
      aria-label="Innovate Insights Consulting — Reach new heights"
      {...props}
    >
      {/* Symbole chevrons */}
      <g transform="translate(2 8) scale(0.82)">
        <path d="M8 46 44 26v16L24 53v18L8 62V46Z" fill="#0A2A66" />
        <path d="M8 46 44 26v6L16 45v17l-8-4V46Z" fill="#123C8C" />
        <path d="M88 50 52 70V54l20-11V25l16 9v16Z" fill="#19C3A5" />
        <path d="M88 50 52 70v-6l28-15V32l8 4v14Z" fill="#0FB392" />
        <path d="M44 26 60 17v11l-16 9V26Z" fill="#22D3B4" />
        <path d="M52 42 68 33v11l-16 9V42Z" fill="#19C3A5" />
      </g>
      {/* Wordmark agrandi */}
      <text
        x="98"
        y="37"
        fontFamily="var(--font-geist-sans), Arial, sans-serif"
        fontSize="23"
        fontWeight="800"
        letterSpacing="-0.6"
        fill="#0A2A66"
      >
        INNOVATE INSIGHTS
      </text>
      <text
        x="98"
        y="60"
        fontFamily="var(--font-geist-sans), Arial, sans-serif"
        fontSize="17"
        fontWeight="700"
        letterSpacing="1.4"
        fill="#19C3A5"
      >
        CONSULTING
      </text>
      <text
        x="98"
        y="81"
        fontFamily="var(--font-geist-sans), Arial, sans-serif"
        fontSize="11"
        fontWeight="600"
        letterSpacing="3.6"
        fill="#F2994A"
      >
        REACH NEW HEIGHTS
      </text>
    </svg>
  )
}

export function BrandMark({ className = '' }: { className?: string }) {
  return <BrandLogo markOnly className={className} />
}