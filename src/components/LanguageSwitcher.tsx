import { useMemo, useState } from 'react'
import { Check, ChevronDown, Languages, Loader2, Search } from 'lucide-react'
import { SUPPORTED_LOCALES } from '../i18n'
import { useI18n } from '../i18n/context'
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuTrigger,
} from './liquid-glass/glass-dropdown-menu'

interface LanguageSwitcherProps {
  className?: string
  compact?: boolean
}

export function LanguageSwitcher({ className = '', compact = false }: LanguageSwitcherProps) {
  const { locale, meta, messages, isLoading, setLocale } = useI18n()
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return SUPPORTED_LOCALES
    return SUPPORTED_LOCALES.filter(
      (item) =>
        item.nativeName.toLowerCase().includes(q) ||
        item.englishName.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.shortLabel.toLowerCase().includes(q),
    )
  }, [query])

  return (
    <GlassDropdownMenu tempo="quick">
      <GlassDropdownMenuTrigger
        aria-label={messages.language.switchAria}
        className={`!h-8 !gap-1.5 !px-3 !text-[12.5px] ${className}`}
      >
        {isLoading ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin text-sky-600 dark:text-sky-400" />
        ) : (
          <Languages className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
        )}
        <span className="font-semibold">
          {compact ? meta.shortLabel : meta.nativeName}
        </span>
        <ChevronDown className="h-3.5 w-3.5 opacity-60" />
      </GlassDropdownMenuTrigger>
      <GlassDropdownMenuContent align="end" className="!w-[340px] sm:!w-[380px] !p-2">
        <div className="px-2 pt-1 pb-2 text-[11px] font-medium text-neutral-500 dark:text-white/50">
          {messages.language.menuTitle}
        </div>
        <div className="relative mb-2 px-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400 dark:text-white/40" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.stopPropagation()}
            placeholder={messages.language.searchPlaceholder}
            className="w-full rounded-xl border border-black/[0.1] bg-white py-1.5 pr-3 pl-8 text-xs text-neutral-950 outline-none placeholder:text-neutral-400 focus:border-sky-500 dark:border-white/[0.1] dark:bg-black/45 dark:text-white dark:placeholder:text-white/35 dark:focus:border-sky-400"
          />
        </div>
        <div className="grid max-h-[320px] grid-cols-2 gap-1 overflow-y-auto pr-0.5">
          {filtered.map((item) => {
            const selected = item.code === locale
            return (
              <GlassDropdownMenuItem
                key={item.code}
                onSelect={() => {
                  setQuery('')
                  void setLocale(item.code)
                }}
                className={`!h-auto !min-h-[42px] !rounded-xl !px-2.5 !py-1.5 flex items-center justify-between gap-1.5 text-start ${
                  selected ? 'bg-black/[0.08] dark:bg-white/[0.14]' : ''
                }`}
              >
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1">
                    <span className="truncate text-[12.5px] font-medium text-neutral-900 dark:text-white/95">
                      {item.nativeName}
                    </span>
                    {item.dir === 'rtl' && (
                      <span className="shrink-0 rounded bg-black/[0.07] px-1 py-0 text-[9px] font-semibold text-neutral-500 dark:bg-white/[0.1] dark:text-white/55">
                        {messages.language.rtlBadge}
                      </span>
                    )}
                  </span>
                  <span className="block truncate text-[10px] text-neutral-500 dark:text-white/45">
                    {item.englishName}
                  </span>
                </span>
                {selected && (
                  <Check className="h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-sky-400" />
                )}
              </GlassDropdownMenuItem>
            )
          })}
          {filtered.length === 0 && (
            <div className="col-span-full py-6 text-center text-xs text-neutral-500 dark:text-white/45">
              {messages.language.noResults}
            </div>
          )}
        </div>
      </GlassDropdownMenuContent>
    </GlassDropdownMenu>
  )
}
