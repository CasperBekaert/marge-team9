// Reads a TimeEdit timetable (an iCalendar .ics text) and turns one week of it into blocks for the
// week planner on /planning. Everything here runs in the user's browser, except the address check,
// which the server's /api/rooster route also uses before it fetches a subscription link.

export type TimetableEvent = { start: Date; end: Date; title: string }
export type LessonBlock = { day: number; from: string; to: string; name: string }

// Only TimeEdit's own cloud may be fetched, so the route cannot be used to reach any other server.
export const TIMEEDIT_HOST = 'cloud.timeedit.net'

export function isTimeEditUrl(value: string): boolean {
  try {
    const url = new URL(value.trim())
    return (
      url.protocol === 'https:' && url.hostname === TIMEEDIT_HOST && !url.username && !url.password
    )
  } catch {
    return false
  }
}

// Calendar apps "subscribe" with webcal:// links; TimeEdit serves the same file over https.
export function normaliseTimeEditUrl(value: string): string {
  return value.trim().replace(/^webcals?:\/\//i, 'https://')
}

// Long lines in an .ics file continue on the next line, which starts with a space or a tab.
function unfold(text: string): string[] {
  return text
    .replace(/\r\n/g, '\n')
    .replace(/\n[ \t]/g, '')
    .split('\n')
}

function unescapeText(value: string): string {
  return value
    .replace(/\\n/gi, ' ')
    .replace(/\\([,;\\])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()
}

// The wall-clock time in a time zone, as the parts of a date.
function zonedParts(date: Date, timeZone: string) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', {
      timeZone,
      hourCycle: 'h23',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      weekday: 'short',
    })
      .formatToParts(date)
      .map((p) => [p.type, p.value]),
  )
  return parts as Record<'year' | 'month' | 'day' | 'hour' | 'minute' | 'weekday', string>
}

// A local time such as 09:15 on 7 December in Brussels, as an exact moment.
function fromZoned(y: number, mo: number, d: number, h: number, mi: number, timeZone: string) {
  const guess = new Date(Date.UTC(y, mo - 1, d, h, mi))
  const p = zonedParts(guess, timeZone)
  const shown = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute)
  return new Date(guess.getTime() - (shown - guess.getTime()))
}

function parseDate(line: string, timeZone: string): Date | null {
  const [head, value = ''] = line.split(/:(.*)/s)
  if (/VALUE=DATE(?!-)/i.test(head)) return null // an all-day item, such as a holiday
  const m = value.trim().match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})?(Z?)$/)
  if (!m) return null
  const [, y, mo, d, h, mi, , z] = m
  if (z) return new Date(Date.UTC(+y, +mo - 1, +d, +h, +mi))
  const tz = head.match(/TZID=([^;:]+)/i)?.[1] ?? timeZone
  try {
    return fromZoned(+y, +mo, +d, +h, +mi, tz)
  } catch {
    return fromZoned(+y, +mo, +d, +h, +mi, timeZone)
  }
}

export function parseIcs(text: string, timeZone = 'Europe/Brussels'): TimetableEvent[] {
  if (!/BEGIN:VCALENDAR/i.test(text)) throw new Error('not-a-calendar')
  const events: TimetableEvent[] = []
  let current: { start?: Date | null; end?: Date | null; title?: string } | null = null
  for (const line of unfold(text)) {
    const name = line.split(/[;:]/)[0].toUpperCase()
    if (line.toUpperCase() === 'BEGIN:VEVENT') current = {}
    else if (line.toUpperCase() === 'END:VEVENT') {
      if (current?.start && current.end && current.end > current.start)
        events.push({ start: current.start, end: current.end, title: current.title || 'Les' })
      current = null
    } else if (current && name === 'DTSTART') current.start = parseDate(line, timeZone)
    else if (current && name === 'DTEND') current.end = parseDate(line, timeZone)
    else if (current && name === 'SUMMARY')
      current.title = unescapeText(line.split(/:(.*)/s)[1] ?? '')
  }
  return events.sort((a, b) => a.start.getTime() - b.start.getTime())
}

// The Monday (as YYYY-MM-DD) of the week a moment falls in, in Brussels.
export function weekOf(date: Date, timeZone = 'Europe/Brussels'): string {
  const p = zonedParts(date, timeZone)
  const day = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(p.weekday)
  const monday = new Date(Date.UTC(+p.year, +p.month - 1, +p.day - day))
  return monday.toISOString().slice(0, 10)
}

// The week to show: this week if it has lessons, else the next week with lessons, else the last one.
export function pickWeek(events: TimetableEvent[], now: Date, timeZone = 'Europe/Brussels') {
  if (!events.length) return null
  const thisWeek = weekOf(now, timeZone)
  const weeks = [...new Set(events.map((e) => weekOf(e.start, timeZone)))].sort()
  return weeks.find((w) => w >= thisWeek) ?? weeks[weeks.length - 1]
}

export function lessonsForWeek(
  events: TimetableEvent[],
  week: string,
  timeZone = 'Europe/Brussels',
): LessonBlock[] {
  const seen = new Set<string>()
  const blocks: LessonBlock[] = []
  for (const e of events) {
    if (weekOf(e.start, timeZone) !== week) continue
    const s = zonedParts(e.start, timeZone)
    const end = zonedParts(e.end, timeZone)
    const day = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(s.weekday)
    const from = `${s.hour}:${s.minute}`
    // A lesson that runs past midnight is cut at the end of its day.
    const to = end.day === s.day ? `${end.hour}:${end.minute}` : '23:59'
    const name = e.title.slice(0, 80)
    const key = `${day}|${from}|${to}|${name}`
    if (to <= from || seen.has(key)) continue
    seen.add(key)
    blocks.push({ day, from, to, name })
  }
  return blocks
}

export function weekLabel(week: string): string {
  return new Intl.DateTimeFormat('nl-BE', {
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  }).format(new Date(`${week}T00:00:00Z`))
}
