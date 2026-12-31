import { useEffect, useState } from 'react'
import { Star } from 'lucide-react'
import { GlassButton } from './liquid-glass'

export const GITHUB_REPO = '88slash/open-roi'
export const GITHUB_REPO_URL = `https://github.com/${GITHUB_REPO}`

const STARS_CACHE_KEY = 'open-roi-gh-stars-v1'
const CACHE_TTL_MS = 10 * 60 * 1000
const STAR_TEXT_RE = /^\d+(?:\.\d+)?[kKmM]?$/

interface CachedStars {
  text: string
  ts: number
}

function readCachedStars(): string | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = sessionStorage.getItem(STARS_CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<CachedStars>
    if (
      typeof parsed.text === 'string' &&
      STAR_TEXT_RE.test(parsed.text) &&
      typeof parsed.ts === 'number' &&
      Date.now() - parsed.ts < CACHE_TTL_MS
    ) {
      return parsed.text
    }
  } catch {
    // ignore storage errors
  }
  return null
}

function writeCachedStars(text: string) {
  try {
    const payload: CachedStars = { text, ts: Date.now() }
    sessionStorage.setItem(STARS_CACHE_KEY, JSON.stringify(payload))
  } catch {
    // ignore storage errors
  }
}

function formatStarCount(count: number): string {
  if (count >= 1000) {
    const val = (count / 1000).toFixed(count >= 10000 ? 0 : 1)
    return `${val.replace(/\.0$/, '')}k`
  }
  return String(count)
}

async function fetchStarCount(signal: AbortSignal): Promise<string | null> {
  try {
    const res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}`, {
      headers: { Accept: 'application/vnd.github+json' },
      signal,
    })
    if (res.ok) {
      const data = (await res.json()) as { stargazers_count?: unknown }
      if (typeof data.stargazers_count === 'number' && Number.isFinite(data.stargazers_count)) {
        return formatStarCount(data.stargazers_count)
      }
    }
  } catch {
    if (signal.aborted) return null
  }

  try {
    const res = await fetch(`https://img.shields.io/github/stars/${GITHUB_REPO}.json`, {
      signal,
    })
    if (res.ok) {
      const data = (await res.json()) as { message?: unknown }
      if (typeof data.message === 'string' && STAR_TEXT_RE.test(data.message.trim())) {
        return data.message.trim()
      }
    }
  } catch {
    // ignore fallback errors
  }
  return null
}

function GitHubMark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  )
}

export function GitHubStarButton({ className = '' }: { className?: string }) {
  const [starText, setStarText] = useState<string | null>(() => readCachedStars())

  useEffect(() => {
    if (starText !== null) return
    const controller = new AbortController()
    void fetchStarCount(controller.signal).then((text) => {
      if (text !== null && !controller.signal.aborted) {
        setStarText(text)
        writeCachedStars(text)
      }
    })
    return () => controller.abort()
  }, [starText])

  const label =
    starText !== null
      ? `Star ${GITHUB_REPO} on GitHub (${starText} stars)`
      : `Star ${GITHUB_REPO} on GitHub`

  return (
    <GlassButton
      asChild
      size="sm"
      tempo="quick"
      icon={<GitHubMark className="h-3.5 w-3.5" />}
      iconPosition="start"
      className={`!px-2.5 sm:!px-3 no-underline ${className}`}
    >
      <a
        href={GITHUB_REPO_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        title={label}
      >
        <span className="num-tabular inline-flex items-center gap-1 text-[12px]">
          <Star
            className={`h-3 w-3 ${
              starText !== null ? 'text-amber-500 dark:text-amber-400' : 'opacity-70'
            }`}
            fill={starText !== null ? 'currentColor' : 'none'}
          />
          <span>{starText !== null ? starText : 'Star'}</span>
        </span>
      </a>
    </GlassButton>
  )
}
