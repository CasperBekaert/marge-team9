'use client'
import { playSaved } from './Audio'
import { TimetableImport } from './TimetableImport'
import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react'
import { printOnly } from '@/lib/marge/print-one'
import { fromFlatList, sameName, type ChapterSubject } from '@/lib/marge/chapters'
import { endTime, HALF_HOURS, halfHourLater, place } from '@/lib/marge/week-grid'
// Hydrate saved browser data after the server render; subsequent changes sync back to storage.
/* eslint-disable react-hooks/set-state-in-effect */
// `older` reads what an earlier version of the site saved under another name; that stays as a copy.
function useSaved<T>(key: string, initial: T, older?: () => T) {
  const [data, setData] = useState<T>(initial)
  const [loaded, setLoaded] = useState(false)
  const [storageError, setStorageError] = useState(false)
  useEffect(() => {
    try {
      const value = localStorage.getItem(key)
      if (value) setData(JSON.parse(value))
      else if (older) setData(older())
    } catch {
      setStorageError(true)
    }
    setLoaded(true)
    // `older` is the same function on every render: it is defined outside the components.
  }, [key, older])
  useEffect(() => {
    if (loaded)
      try {
        localStorage.setItem(key, JSON.stringify(data))
      } catch {
        setStorageError(true)
      }
  }, [data, key, loaded])
  return { data, setData, loaded, storageError }
}
export function exportCSV(name: string, rows: (string | number)[][]) {
  const csv =
    '\ufeff' +
    rows
      .map((row) =>
        row
          .map(
            (v) =>
              '"' +
              String(v)
                .replace(/^[=+@-]/, "'$&")
                .replaceAll('"', '""') +
              '"',
          )
          .join(';'),
      )
      .join('\r\n')
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = name + '.csv'
  a.click()
  URL.revokeObjectURL(url)
}
export function Actions({ download }: { download: () => void }) {
  return (
    <div className="tool-actions">
      <button className="quiet-button" onClick={download}>
        Download voor Excel
      </button>
      <button className="quiet-button" onClick={(e) => printOnly(e.currentTarget.closest('.tool'))}>
        Afdrukken / PDF
      </button>
    </div>
  )
}
export function StorageNote({ error }: { error: boolean }) {
  return (
    <p className="smallprint" role={error ? 'alert' : undefined}>
      {error
        ? 'Bewaren op dit toestel lukt niet. Download je werk voordat je deze pagina sluit.'
        : 'Automatisch bewaard op dit toestel. Download een kopie om je werk mee te nemen.'}
    </p>
  )
}
type Block = { id: string; day: number; from: string; to: string; name: string; kind: string }
const days = ['Maandag', 'Dinsdag', 'Woensdag', 'Donderdag', 'Vrijdag', 'Zaterdag', 'Zondag']
const kinds = ['lessen', 'activiteiten', 'studeren', 'reserve']
const labels = ['Lessen en examens', 'Activiteiten', 'Studeeruren', 'Reserve-uren']
export function WeekPlanner() {
  const { data: blocks, setData: setBlocks, storageError } = useSaved<Block[]>('marge-week-v1', [])
  const [kind, setKind] = useState('lessen')
  const [edit, setEdit] = useState<Block | null>(null)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const form = useRef<HTMLFormElement>(null)
  // A click on an empty half hour fills in the day and the time, so only the name is left to type.
  function choose(day: number, from: string) {
    const fields = form.current?.elements
    if (!fields) return
    const set = (name: string, value: string) => {
      ;(fields.namedItem(name) as HTMLInputElement | HTMLSelectElement).value = value
    }
    set('day', String(day))
    set('from', from)
    set('to', halfHourLater(from))
    setError('')
    setNotice(`${days[day]} om ${from} gekozen. Vul in wat je gaat doen.`)
    ;(fields.namedItem('name') as HTMLInputElement).focus()
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const block = {
      id: edit?.id || crypto.randomUUID(),
      day: Number(fd.get('day')),
      from: String(fd.get('from')),
      to: endTime(String(fd.get('to'))),
      name: String(fd.get('name')).trim(),
      kind,
    }
    if (block.to <= block.from) {
      setError('Het einduur moet later zijn dan het beginuur.')
      return
    }
    if (
      blocks.some(
        (b) => b.id !== block.id && b.day === block.day && b.from < block.to && b.to > block.from,
      )
    ) {
      setError('Dit blok overlapt met een ander blok. Kies een vrij tijdstip of pas dat blok aan.')
      return
    }
    setBlocks((bs) =>
      [...bs.filter((b) => b.id !== block.id), block].sort((a, b) => a.from.localeCompare(b.from)),
    )
    setError('')
    playSaved()
    setNotice(edit ? 'Je blok is aangepast.' : 'Je blok is toegevoegd.')
    setEdit(null)
    e.currentTarget.reset()
  }
  return (
    <section className="tool week-tool" id="weekplanner">
      <div className="tool-head">
        <div>
          <h3>Jouw week, in vier lagen.</h3>
          <StorageNote error={storageError} />
        </div>
        <Actions
          download={() =>
            exportCSV('marge-weekplanning', [
              ['Dag', 'Van', 'Tot', 'Wat', 'Soort'],
              ...blocks.map((b) => [days[b.day], b.from, b.to, b.name, b.kind]),
            ])
          }
        />
      </div>
      <TimetableImport
        planned={blocks}
        onImport={(lessons) => {
          setBlocks((bs) =>
            [
              ...bs,
              ...lessons.map(({ day, from, to, name }) => ({
                id: crypto.randomUUID(),
                day,
                from,
                to,
                name,
                kind: 'lessen',
              })),
            ].sort((a, b) => a.from.localeCompare(b.from)),
          )
          setError('')
          setNotice('')
          playSaved()
        }}
      />
      <div className="tab-row" aria-label="Soort blok">
        {kinds.map((k, i) => (
          <button key={k} className="tab" aria-pressed={kind === k} onClick={() => setKind(k)}>
            {labels[i]}
          </button>
        ))}
      </div>
      <div className="week-form">
        <form ref={form} key={edit?.id || 'new'} onSubmit={submit} className="field-grid">
          <div className="field">
            <label htmlFor="block-day">Dag</label>
            <select id="block-day" name="day" defaultValue={edit?.day || 0}>
              {days.map((d, i) => (
                <option value={i} key={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="block-from">Van</label>
            <input
              id="block-from"
              name="from"
              type="time"
              required
              defaultValue={edit?.from || '09:00'}
            />
          </div>
          <div className="field">
            <label htmlFor="block-to">Tot</label>
            <input
              id="block-to"
              name="to"
              type="time"
              required
              defaultValue={edit ? edit.to.replace('24:00', '00:00') : '10:30'}
            />
          </div>
          <div className="field">
            <label htmlFor="block-name">Wat ga je doen?</label>
            <input
              id="block-name"
              name="name"
              maxLength={80}
              required
              placeholder="Bijvoorbeeld: Economie"
              defaultValue={edit?.name || ''}
            />
          </div>
          <button className="button small">{edit ? 'Bewaar wijziging' : 'Voeg blok toe'}</button>
          {edit && (
            <button type="button" className="quiet-button" onClick={() => setEdit(null)}>
              Stop met wijzigen
            </button>
          )}
          {edit && (
            <button
              type="button"
              className="quiet-button"
              onClick={() => {
                setBlocks((bs) => bs.filter((x) => x.id !== edit.id))
                setNotice(`${edit.name} verwijderd.`)
                setError('')
                setEdit(null)
              }}
            >
              Verwijder dit blok
            </button>
          )}
        </form>
        {error && (
          <p role="alert" className="error">
            {error}
          </p>
        )}
        {notice && (
          <p role="status" className="smallprint" style={{ marginTop: 15 }}>
            {notice}
          </p>
        )}
      </div>
      {/* On a phone the week is wider than the screen: with focus, the arrow keys move it sideways. */}
      <div className="week-scroll" role="region" aria-label="Je week, per halfuur" tabIndex={0}>
        <div className="week-grid">
          <div className="week-times" aria-hidden="true">
            <span className="week-day-name" />
            {HALF_HOURS.map((time) => (
              <span key={time}>{time}</span>
            ))}
          </div>
          {days.map((day, i) => (
            <div key={day} className="week-day" role="group" aria-label={day}>
              <h4 className="week-day-name">{day}</h4>
              <div className="week-rows">
                {/* A shortcut for the mouse and for touch. With the keyboard or a screen reader you
                    plan with the form above, instead of passing 336 empty half hours. */}
                <div aria-hidden="true">
                  {HALF_HOURS.map((time) => (
                    <div key={time} className="week-cell" onClick={() => choose(i, time)} />
                  ))}
                </div>
                {blocks
                  .filter((b) => b.day === i)
                  .map((b) => {
                    const { start, rows } = place(b)
                    return (
                      <button
                        key={b.id}
                        className="plan-block"
                        data-kind={b.kind}
                        data-short={rows < 2}
                        style={{ '--start': start, '--rows': rows } as CSSProperties}
                        onClick={() => {
                          setEdit(b)
                          setKind(b.kind)
                          setError('')
                          setNotice(`Je past ${b.name} aan.`)
                          // The form is drawn again with this block's values: focus it after that.
                          setTimeout(() => document.getElementById('block-name')?.focus())
                        }}
                        aria-label={`${b.name}, ${b.from} tot ${b.to}, wijzigen`}
                        title={`${b.name}, ${b.from} tot ${b.to}`}
                      >
                        <b>{b.name}</b>
                        <span>
                          {b.from} – {b.to}
                        </span>
                      </button>
                    )
                  })}
              </div>
            </div>
          ))}
        </div>
      </div>
      <p className="smallprint" style={{ marginTop: 18 }}>
        Klik op een leeg halfuur om er iets te plannen. Klik op een blok om het aan te passen of te
        verwijderen. Op je telefoon kan je de week opzij schuiven.
      </p>
    </section>
  )
}
type Task = { id: string; date: string; subject: string; task: string; done: boolean }
export function Deadlines() {
  const { data, setData, storageError } = useSaved<Task[]>('marge-deadlines-v1', [])
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    setData((xs) =>
      [
        ...xs,
        {
          id: crypto.randomUUID(),
          date: String(fd.get('date')),
          subject: String(fd.get('subject')),
          task: String(fd.get('task')),
          done: false,
        },
      ].sort((a, b) => a.date.localeCompare(b.date)),
    )
    e.currentTarget.reset()
  }
  return (
    <section className="tool" id="deadlines">
      <div className="tool-head">
        <div>
          <h3>Alles op één deadlinelijst.</h3>
          <StorageNote error={storageError} />
        </div>
        <Actions
          download={() =>
            exportCSV('marge-deadlines', [
              ['Datum', 'Vak', 'Taak', 'Klaar'],
              ...data.map((d) => [d.date, d.subject, d.task, d.done ? 'Ja' : 'Nee']),
            ])
          }
        />
      </div>
      <form onSubmit={submit} className="field-grid">
        <div className="field">
          <label htmlFor="deadline-date">Datum</label>
          <input name="date" id="deadline-date" type="date" required />
        </div>
        <div className="field">
          <label htmlFor="deadline-subject">Vak</label>
          <input name="subject" id="deadline-subject" required maxLength={80} />
        </div>
        <div className="field">
          <label htmlFor="deadline-task">Wat moet klaar zijn?</label>
          <input name="task" id="deadline-task" required maxLength={150} />
        </div>
        <button className="button small">Voeg deadline toe</button>
      </form>
      {!data.length ? (
        <p className="empty">Je lijst begint leeg. Voeg de eerste taak of test toe.</p>
      ) : (
        <ul className="task-list">
          {data.map((d) => (
            <li key={d.id}>
              <input
                type="checkbox"
                checked={d.done}
                aria-label={`${d.task} afvinken`}
                onChange={() =>
                  setData((xs) => xs.map((x) => (x.id === d.id ? { ...x, done: !x.done } : x)))
                }
              />
              <div className={`grow ${d.done ? 'done' : ''}`}>
                <strong>{d.task}</strong>
                <small>
                  {new Date(d.date + 'T12:00:00').toLocaleDateString('nl-BE', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}{' '}
                  · {d.subject}
                </small>
              </div>
              <button
                className="quiet-button"
                aria-label={`Verwijder deadline ${d.task}`}
                onClick={() => setData((xs) => xs.filter((x) => x.id !== d.id))}
              >
                Verwijder
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="smallprint" role="status">
        {data.filter((d) => !d.done).length} open · {data.filter((d) => d.done).length} afgevinkt
      </p>
    </section>
  )
}
const olderChapters = () =>
  fromFlatList(JSON.parse(localStorage.getItem('marge-hoofdstukken-v1') || '[]'))
export function Chapters() {
  const { data, setData, storageError } = useSaved<ChapterSubject[]>(
    'marge-leerstof-v2',
    [],
    olderChapters,
  )
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [undo, setUndo] = useState<ChapterSubject[] | null>(null)
  const changeSubject = (id: string, change: (s: ChapterSubject) => ChapterSubject) =>
    setData((subjects) => subjects.map((s) => (s.id === id ? change(s) : s)))
  function remove(next: ChapterSubject[], message: string) {
    setUndo(data)
    setData(next)
    setNotice(message)
  }
  function addSubject(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const name = String(new FormData(e.currentTarget).get('subject')).trim()
    if (!name) {
      setError('Geef je vak een naam.')
      return
    }
    if (data.some((s) => sameName(s.name, name))) {
      setError(`${name} staat er al. Voeg je hoofdstuk toe bij dat vak.`)
      return
    }
    const id = crypto.randomUUID()
    setData((subjects) => [...subjects, { id, name, chapters: [] }])
    setError('')
    setUndo(null)
    setNotice(`${name} toegevoegd. Vul nu de hoofdstukken in.`)
    e.currentTarget.reset()
    // The new subject's own field is on the page after this render: go there.
    setTimeout(() => document.getElementById(`chapter-${id}`)?.focus())
  }
  function addChapter(e: FormEvent<HTMLFormElement>, subject: ChapterSubject) {
    e.preventDefault()
    const input = e.currentTarget.elements.namedItem('title') as HTMLInputElement
    const title = input.value.trim()
    if (!title) return
    changeSubject(subject.id, (s) => ({
      ...s,
      chapters: [...s.chapters, { id: crypto.randomUUID(), title, done: false }],
    }))
    setUndo(null)
    setNotice(`${title} toegevoegd bij ${subject.name}.`)
    input.value = ''
    input.focus()
  }
  return (
    <section className="tool" id="leerstof">
      <div className="tool-head">
        <div>
          <h3>Wat moet je kennen?</h3>
          <StorageNote error={storageError} />
        </div>
        <Actions
          download={() =>
            exportCSV('marge-leerstof', [
              ['Vak', 'Hoofdstuk', 'Gekend'],
              ...data.flatMap((s) =>
                s.chapters.length
                  ? s.chapters.map((c) => [s.name, c.title, c.done ? 'Ja' : 'Nee'])
                  : [[s.name, '', '']],
              ),
            ])
          }
        />
      </div>
      <form className="field-grid" onSubmit={addSubject}>
        <div className="field wide">
          <label htmlFor="chapter-subject">Vak</label>
          <input
            id="chapter-subject"
            name="subject"
            required
            maxLength={80}
            placeholder="Bijvoorbeeld: Economie"
          />
        </div>
        <button className="button small">Voeg vak toe</button>
      </form>
      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}
      <div className="chapter-feedback">
        <p role="status" className="smallprint">
          {notice}
        </p>
        {undo && (
          <button
            className="quiet-button"
            onClick={() => {
              setData(undo)
              setUndo(null)
              setNotice('Verwijderen ongedaan gemaakt.')
            }}
          >
            Ongedaan maken
          </button>
        )}
      </div>
      {!data.length ? (
        <p className="empty">
          Begin met een vak. Daarna voeg je er de hoofdstukken uit je inhoudstafel aan toe.
        </p>
      ) : (
        <div className="chapter-subjects">
          {data.map((s) => (
            <section key={s.id} className="chapter-subject" aria-labelledby={`subject-${s.id}`}>
              <div className="chapter-subject-head">
                <h4 id={`subject-${s.id}`}>{s.name}</h4>
                <span className="smallprint">
                  {s.chapters.length
                    ? `${s.chapters.filter((c) => c.done).length} van ${s.chapters.length} gekend`
                    : 'Nog geen hoofdstukken'}
                </span>
                <button
                  className="quiet-button"
                  aria-label={`Verwijder vak ${s.name} en zijn hoofdstukken`}
                  onClick={() =>
                    remove(
                      data.filter((x) => x.id !== s.id),
                      `${s.name} verwijderd.`,
                    )
                  }
                >
                  Verwijder vak
                </button>
              </div>
              {s.chapters.length > 0 && (
                <ul className="task-list">
                  {s.chapters.map((c) => (
                    <li key={c.id}>
                      <input
                        type="checkbox"
                        checked={c.done}
                        aria-label={`${c.title} gekend`}
                        onChange={() =>
                          changeSubject(s.id, (x) => ({
                            ...x,
                            chapters: x.chapters.map((y) =>
                              y.id === c.id ? { ...y, done: !y.done } : y,
                            ),
                          }))
                        }
                      />
                      <div className={`grow ${c.done ? 'done' : ''}`}>
                        <strong>{c.title}</strong>
                      </div>
                      <button
                        className="quiet-button"
                        aria-label={`Verwijder hoofdstuk ${c.title}`}
                        onClick={() =>
                          remove(
                            data.map((x) =>
                              x.id === s.id
                                ? { ...x, chapters: x.chapters.filter((y) => y.id !== c.id) }
                                : x,
                            ),
                            `${c.title} verwijderd.`,
                          )
                        }
                      >
                        Verwijder
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              <form className="chapter-add" onSubmit={(e) => addChapter(e, s)}>
                <div className="field">
                  <label htmlFor={`chapter-${s.id}`}>Hoofdstuk toevoegen aan {s.name}</label>
                  <input id={`chapter-${s.id}`} name="title" required maxLength={150} />
                </div>
                <button className="button small">Voeg hoofdstuk toe</button>
              </form>
            </section>
          ))}
        </div>
      )}
    </section>
  )
}
