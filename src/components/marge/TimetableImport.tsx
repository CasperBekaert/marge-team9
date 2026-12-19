'use client'
// "Neem je lesrooster over", inside the week planner: the user picks the .ics file of their timetable,
// chooses one week from it, and the lessons become blocks. Asked for by the user of the first test
// round (docs/test-report.md, finding B3), who did not want to type every lesson.
import { useRef, useState, type ChangeEvent } from 'react'
import {
  lessonsThatFit,
  mondayOf,
  readTimetable,
  weeksOf,
  type Lesson,
} from '@/lib/marge/timetable'

const MAX_BYTES = 2_000_000
const lessonWord = (n: number) => (n === 1 ? '1 les' : `${n} lessen`)
const weekLabel = (monday: string) =>
  new Intl.DateTimeFormat('nl-BE', {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(`${monday}T12:00:00Z`))

export function TimetableImport({
  planned,
  onImport,
}: {
  planned: { day: number; from: string; to: string }[]
  onImport: (lessons: Lesson[]) => void
}) {
  const [lessons, setLessons] = useState<Lesson[]>([])
  const [week, setWeek] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const weeks = weeksOf(lessons)

  async function choose(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    setLessons([])
    setError('')
    setNotice('')
    if (!file) return
    if (file.size > MAX_BYTES) {
      setError('Dit bestand is te groot. Kies een rooster van hoogstens één semester.')
      return
    }
    try {
      const found = readTimetable(await file.text())
      if (found.lessons.length === 0) {
        setError('In dit bestand staan geen lessen met een begin- en einduur. Kies een ander rooster.')
        return
      }
      const all = weeksOf(found.lessons)
      const thisWeek = mondayOf(new Date().toISOString().slice(0, 10))
      setLessons(found.lessons)
      // This week, or the next one with lessons; a timetable from the past opens on its last week.
      setWeek((all.find((w) => w.monday >= thisWeek) ?? all[all.length - 1]).monday)
      setNotice(
        `${lessonWord(found.lessons.length)} gevonden. Kies de week die je wil overnemen.` +
          (found.skipped
            ? ` ${found.skipped} ${found.skipped === 1 ? 'regel' : 'regels'} zonder bruikbaar uur overgeslagen.`
            : ''),
      )
    } catch {
      setError('Dit is geen kalenderbestand. Kies het .ics-bestand van je lesrooster.')
    }
  }

  function add() {
    const { fits, overlapping } = lessonsThatFit(lessons, week, planned)
    if (fits.length) onImport(fits)
    setLessons([])
    if (input.current) input.current.value = ''
    const left = overlapping
      ? ` ${lessonWord(overlapping)} niet toegevoegd: er staat al iets op dat uur.`
      : ''
    setNotice(`${fits.length ? lessonWord(fits.length) : 'Geen lessen'} toegevoegd aan je week.${left}`)
  }

  return (
    <details className="timetable-import" style={{ marginBottom: 24 }}>
      <summary>Neem je lesrooster over</summary>
      <p style={{ marginTop: 16 }}>
        Heb je je rooster uit TimeEdit als kalenderbestand (.ics)? Kies het hier, dan hoef je je
        lessen niet over te typen. Het bestand wordt alleen in je browser gelezen en nergens naartoe
        gestuurd.
      </p>
      <div
        className="field-grid"
        style={{
          marginTop: 16,
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))',
        }}
      >
        <div className="field">
          <label htmlFor="timetable-file">Kalenderbestand (.ics)</label>
          <input
            ref={input}
            id="timetable-file"
            type="file"
            accept=".ics,text/calendar"
            onChange={choose}
            aria-describedby={error ? 'timetable-error' : undefined}
            aria-invalid={error ? true : undefined}
          />
        </div>
        {lessons.length > 0 && (
          <>
            <div className="field">
              <label htmlFor="timetable-week">Week van</label>
              <select id="timetable-week" value={week} onChange={(e) => setWeek(e.target.value)}>
                {weeks.map((w) => (
                  <option key={w.monday} value={w.monday}>
                    {weekLabel(w.monday)} ({lessonWord(w.count)})
                  </option>
                ))}
              </select>
            </div>
            <button type="button" className="button small" onClick={add}>
              Voeg deze lessen toe
            </button>
          </>
        )}
      </div>
      {error && (
        <p id="timetable-error" role="alert" className="error">
          {error}
        </p>
      )}
      {notice && (
        <p role="status" className="smallprint" style={{ marginTop: 15 }}>
          {notice}
        </p>
      )}
    </details>
  )
}
