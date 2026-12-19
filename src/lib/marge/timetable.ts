// Reads a timetable file (.ics, the calendar format TimeEdit and other timetable tools export) and
// turns it into lessons for the week planner. It runs in the user's browser: the file is never sent
// anywhere.
export type Lesson = { date: string; day: number; from: string; to: string; name: string }
export type Timetable = { lessons: Lesson[]; skipped: number }
type PlannedBlock = { day: number; from: string; to: string }

const ZONE = 'Europe/Brussels'
const pad = (n: number) => String(n).padStart(2, '0')

// A moment in the file as a date and a time in Brussels. A time that ends in Z is in UTC, so it is
// converted; any other time is already the time on the timetable. A date without a time is null.
function moment(value: string): { date: string; time: string } | null {
  const m = /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})?(Z?)$/.exec(value.trim())
  if (!m) return null
  const [, y, mo, d, h, mi, , utc] = m
  if (!utc) return { date: `${y}-${mo}-${d}`, time: `${h}:${mi}` }
  const when = new Date(Date.UTC(+y, +mo - 1, +d, +h, +mi))
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: ZONE,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(when)
      .map((p) => [p.type, p.value]),
  )
  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    time: `${parts.hour}:${parts.minute}`,
  }
}

const weekday = (date: string) => (new Date(`${date}T12:00:00Z`).getUTCDay() + 6) % 7

/** The Monday of the week a date is in, as yyyy-mm-dd. */
export function mondayOf(date: string): string {
  const d = new Date(`${date}T12:00:00Z`)
  d.setUTCDate(d.getUTCDate() - weekday(date))
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`
}

const plainText = (value: string) =>
  value
    .replace(/\\n/gi, ' ')
    .replace(/\\([,;\\])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()

/** All lessons in the file, and how many entries were left out (whole days, cancelled, unreadable). */
export function readTimetable(text: string): Timetable {
  if (!/BEGIN:VCALENDAR/i.test(text)) throw new Error('not a calendar file')
  // A long line continues on the next line, which then starts with a space or a tab.
  const lines = text.replace(/\r?\n[ \t]/g, '').split(/\r?\n/)
  const lessons: Lesson[] = []
  let skipped = 0
  let entry: Record<string, string> | null = null
  let inside = 0 // an alarm inside an entry has fields of its own, which are not the lesson's
  for (const line of lines) {
    if (/^BEGIN:VEVENT$/i.test(line.trim())) {
      entry = {}
      inside = 0
    } else if (/^END:VEVENT$/i.test(line.trim())) {
      const start = moment(entry?.DTSTART ?? '')
      const end = moment(entry?.DTEND ?? '')
      if (
        !start ||
        !end ||
        start.date !== end.date ||
        end.time <= start.time ||
        entry?.STATUS?.trim().toUpperCase() === 'CANCELLED'
      )
        skipped++
      else
        lessons.push({
          date: start.date,
          day: weekday(start.date),
          from: start.time,
          to: end.time,
          name: plainText(entry?.SUMMARY ?? '').slice(0, 80) || 'Les',
        })
      entry = null
    } else if (entry) {
      if (/^BEGIN:/i.test(line)) inside++
      else if (/^END:/i.test(line)) inside--
      else if (inside === 0) {
        const m = /^([A-Z-]+)(?:;(?:"[^"]*"|[^":])*)?:(.*)$/i.exec(line)
        if (m) entry[m[1].toUpperCase()] = m[2]
      }
    }
  }
  lessons.sort((a, b) => (a.date + a.from).localeCompare(b.date + b.from))
  return { lessons, skipped }
}

/** The weeks that hold lessons, each with its number of lessons. */
export function weeksOf(lessons: Lesson[]): { monday: string; count: number }[] {
  const weeks = new Map<string, number>()
  for (const { date } of lessons) weeks.set(mondayOf(date), (weeks.get(mondayOf(date)) ?? 0) + 1)
  return [...weeks].sort(([a], [b]) => a.localeCompare(b)).map(([monday, count]) => ({ monday, count }))
}

/** The lessons of one week that fit next to the blocks already planned. The rest overlaps. */
export function lessonsThatFit(lessons: Lesson[], monday: string, planned: PlannedBlock[]) {
  const taken = [...planned]
  const fits: Lesson[] = []
  let overlapping = 0
  for (const lesson of lessons.filter((l) => mondayOf(l.date) === monday)) {
    if (taken.some((b) => b.day === lesson.day && b.from < lesson.to && b.to > lesson.from)) overlapping++
    else {
      taken.push(lesson)
      fits.push(lesson)
    }
  }
  return { fits, overlapping }
}
