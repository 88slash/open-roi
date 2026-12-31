interface BrandLogoProps {
  size?: number
  className?: string
}

/** 算清 / OpenROI 极简几何标志：零轴盈亏平衡线 + 回本 J 曲线 + 翠绿回本拐点 */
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
        width="32"
        height="32"
        rx="8.5"
        className="fill-neutral-950 dark:fill-white"
      />
      <line
        x1="6"
        y1="16"
        x2="26"
        y2="16"
        strokeWidth="1.25"
        strokeLinecap="round"
        className="stroke-white/35 dark:stroke-black/28"
      />
      <path
        d="M7.2 22.8C14.4 22.8 18.4 19.8 20.2 16C21.4 13.4 22.4 10.8 23.0 8.5"
        strokeWidth="2.25"
        strokeLinecap="round"
        className="stroke-white dark:stroke-neutral-950"
      />
      <circle cx="20.2" cy="16" r="4.0" fill="#10B981" fillOpacity="0.28" />
      <circle cx="20.2" cy="16" r="2.1" fill="#10B981" />
    </svg>
  )
}
