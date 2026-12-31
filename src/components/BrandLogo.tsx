interface BrandLogoProps {
  size?: number
  className?: string
}

/** 算清 / OpenROI 极简品牌标志：黑色圆角方框 + 开口圆环 + 薄荷绿圆点 */
export function BrandLogo({ size = 26, className = '' }: BrandLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect
        x="0.5"
        y="0.5"
        width="31"
        height="31"
        rx="6.9"
        fill="#000000"
        className="stroke-transparent dark:stroke-white/20"
        strokeWidth="1"
      />
      <path
        d="M19.17 25.00A9.54 9.54 0 1 1 25.00 19.17"
        stroke="#FFFFFF"
        strokeWidth="3.45"
        strokeLinecap="butt"
      />
      <circle cx="22.68" cy="22.68" r="2.79" fill="#9DF5C5" />
    </svg>
  )
}
