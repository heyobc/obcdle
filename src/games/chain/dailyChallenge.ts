
import { isTrustedChain } from './answerEngine'
import type { SessionPuzzle } from './gameSession'
import { isOriginal } from './playtest'

const START_DATE = '2026-12-10'

const DAILY_CHAINS = [
  'acı tatlı sert kaya tuzu',
  'açık ara sıcak yemek borusu',
  'gönül gözü kapalı hava olayları',
  'kirli beyaz taş fırın ekmeği',
  'beyaz perde arkası yarın sabah',
  'düz tahta oyuncak tren maketi',
  'eli açık gri su birikintisi',
  'gözü kapalı gişe rekoru kırmak',
  'kırık beyaz taş duvar saati',
  'ince belli başlı başına buyruk',
  'koyu kırmızı kadife perde arkası',
  'porselen tabak çanak çömlek fırını',
  'sol açık gri pasaport kontrolü',
  'tatlı sert tahta blok flüt',
  'usta eli açık alan savunması',
  'uzun ince porselen fincan tabağı',
  'seramik tabak çanak anten direği',
  'yarı açık mavi ekran kartı',
  'zifiri karanlık gece nöbeti devralmak',
]

export function getDailyDate(
  date = new Date()
): string {

  const parts = new Intl.DateTimeFormat(
    'en-GB',
    {
      timeZone: 'Europe/Istanbul',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }
  ).formatToParts(date)

  const getPart = (type: string) =>
    parts.find(part => part.type === type)?.value

  return (
    `${getPart('year')}-${getPart('month')}-${getPart('day')}`
  )
}

function getDayIndex(date: string): number {

  const difference =
    Date.parse(date) -
    Date.parse(START_DATE)

  return Math.floor(
    difference / 86400000
  )
}

export function getDailyNumber(
  date = getDailyDate()
): number {

  return getDayIndex(date) + 1
}

export function getDailyPuzzle(
  available: SessionPuzzle[],
  date = getDailyDate()
): SessionPuzzle {

  const dayIndex = getDayIndex(date)

  const index =
    (
      (dayIndex % DAILY_CHAINS.length) +
      DAILY_CHAINS.length
    ) % DAILY_CHAINS.length

  const originalPool = isOriginal
    ? available.filter(puzzle => Number.isInteger(puzzle.daily_order))
        .sort((a, b) => (a.daily_order ?? 0) - (b.daily_order ?? 0))
    : []
  const chain = isOriginal && originalPool.length
    ? originalPool[((dayIndex % originalPool.length) + originalPool.length) % originalPool.length].solution.join(' ')
    : DAILY_CHAINS[index]
  const eligible = (isOriginal ? originalPool : available).filter(puzzle =>
    puzzle.review_status === (isOriginal ? 'original_local' : 'approved') &&
    puzzle.difficulty === 'medium' &&
    typeof puzzle.id === 'string' &&
    isTrustedChain(puzzle.solution, 5, true),
  )

  if (!eligible.length) {
    throw new Error('No playable daily puzzle available.')
  }

  const replacementIndex = ((dayIndex % eligible.length) + eligible.length) % eligible.length
  const basePuzzle = eligible.find(puzzle => puzzle.solution.join(' ') === chain) ??
    eligible.sort((first, second) => first.id < second.id ? -1 : first.id > second.id ? 1 : 0)[replacementIndex]

  return {
    ...basePuzzle,

    id: `daily:${date}:${basePuzzle.id}`,

    solution: [...basePuzzle.solution],

    mistake_limit: 6,

    source: 'daily_challenge',
  }
}

export function getDailyPuzzleDate(
  puzzle: SessionPuzzle
): string | null {

  const match = puzzle.id.match(
    /^daily:(\d{4}-\d{2}-\d{2}):/
  )

  return match?.[1] ?? null
}
