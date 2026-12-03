'use client'
// Puts a user's lessons from TimeEdit into the week planner, from the link behind Abonneren.
// The link stays in this browser (localStorage). The server only fetches the timetable for us,
// because browsers may not read TimeEdit's file directly; it keeps nothing.
import { useEffect, useState, type FormEvent } from 'react'
import {
  lessonsForWeek,
  parseIcs,
  pickWeek,
  weekLabel,
  type LessonBlock,
} from '@/lib/marge/timetable'

const LINK_KEY = 'marge-timeedit-link'
const EXAMPLE = '/voorbeeld/timeedit-voorbeeld.ics'

export function TimetableImport({
  onImport,
  onClear,
  imported,
}: {
  onImport: (lessons: LessonBlock[]) => { added: number; skipped: number }
  onClear: () => void
  imported: number
}) {
  const [link, setLink] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- read saved link after hydration
      setLink(localStorage.getItem(LINK_KEY) || '')
    } catch {}
  }, [])

  function place(text: string, source: string) {
    const events = parseIcs(text)
    const week = pickWeek(events, new Date())
    if (!week) {
      setError('In dit rooster staan geen lessen met een begin- en einduur.')
      return
    }
    const { added, skipped } = onImport(lessonsForWeek(events, week))
    setNotice(
      `${added} ${added === 1 ? 'les' : 'lessen'} uit ${source} gezet, week van ${weekLabel(week)}.` +
        (skipped
          ? ` ${skipped} ${skipped === 1 ? 'les overlapte' : 'lessen overlapten'} met een eigen blok en ${skipped === 1 ? 'staat' : 'staan'} er niet bij.`
          : ''),
    )
  }

  async function fetchLink(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    setNotice('')
    const url = link.trim()
    if (!url) {
      setError('Plak eerst de link achter Abonneren in je TimeEdit-rooster.')
      return
    }
    setBusy(true)
    try {
      const res = await fetch('/api/rooster', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        setError(body.error || 'Je rooster kon niet laden. Probeer het opnieuw.')
        return
      }
      try {
        localStorage.setItem(LINK_KEY, url)
      } catch {}
      place(await res.text(), 'je TimeEdit-rooster')
    } catch {
      setError('Je rooster kon niet laden. Controleer je verbinding en probeer opnieuw.')
    } finally {
      setBusy(false)
    }
  }

  async function tryExample() {
    setError('')
    setNotice('')
    setBusy(true)
    try {
      const res = await fetch(EXAMPLE)
      place(await res.text(), 'het voorbeeldrooster')
    } catch {
      setError('Het voorbeeldrooster kon niet laden.')
    } finally {
      setBusy(false)
    }
  }

  function forget() {
    try {
      localStorage.removeItem(LINK_KEY)
    } catch {}
    setLink('')
    onClear()
    setError('')
    setNotice('Je link en de lessen uit TimeEdit zijn van dit toestel gewist.')
  }

  return (
    <div className="timetable-import">
      <h4>Je lessen uit TimeEdit</h4>
      <p className="smallprint">
        Zo vind je je link: ga naar Oasis, kies <strong>Mijn kalender</strong>, open je{' '}
        <strong>Rooster</strong> en klik op <strong>Abonneren</strong>. Kopieer de link die je
        krijgt en plak hem hieronder. Marge zet de lessen van deze week, of van je eerstvolgende
        lesweek, in je planning.
      </p>
      <form onSubmit={fetchLink} className="timetable-form">
        <div className="field">
          <label htmlFor="timeedit-link">Link van je TimeEdit-abonnement</label>
          <input
            id="timeedit-link"
            name="link"
            type="url"
            inputMode="url"
            autoComplete="off"
            spellCheck={false}
            placeholder="https://cloud.timeedit.net/ugent/…/….ics"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            aria-describedby="timeedit-privacy"
          />
        </div>
        <button className="button small" disabled={busy}>
          {busy ? 'Even geduld…' : 'Haal mijn lessen op'}
        </button>
        <button type="button" className="quiet-button" onClick={tryExample} disabled={busy}>
          Probeer met een voorbeeldrooster
        </button>
        {(link || imported > 0) && (
          <button type="button" className="quiet-button" onClick={forget} disabled={busy}>
            Vergeet link en lessen
          </button>
        )}
      </form>
      <p id="timeedit-privacy" className="smallprint">
        Je link blijft op dit toestel. Marge haalt je rooster op en bewaart het nergens. Dit is een
        oefenwebsite: wil je niets van jezelf gebruiken, probeer dan het voorbeeldrooster.
      </p>
      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}
      {notice && (
        <p role="status" className="smallprint">
          {notice}
        </p>
      )}
    </div>
  )
}
