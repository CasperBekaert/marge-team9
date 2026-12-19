import { useEffect, useState, type KeyboardEvent } from 'react'

type Props = {
  days: Date[]
  slots: string[]
  busy: boolean
  onToggle: (iso: string) => void
}

const times = Array.from(
  { length: 26 },
  (_, i) => `${String(8 + Math.floor(i / 2)).padStart(2, '0')}:${i % 2 ? '30' : '00'}`,
)

export function AvailabilityGrid({ days, slots, busy, onToggle }: Props) {
  const [lastFocus, setLastFocus] = useState('')
  // Refresh at the next half hour even if the user leaves this week open.
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const halfHour = 30 * 60 * 1000
    const timer = setTimeout(() => setNow(Date.now()), halfHour - (now % halfHour))
    return () => clearTimeout(timer)
  }, [now])
  const rows = times.map((time) =>
    days.map((day) => {
      const d = new Date(day)
      const [h, m] = time.split(':').map(Number)
      d.setHours(h, m, 0, 0)
      return { iso: d.toISOString(), past: d.getTime() <= now }
    }),
  )
  // Only one button belongs in the Tab order. A new week or an expired slot needs a new entry point.
  const available = rows.flat().filter((slot) => !slot.past)
  const entry = available.find((slot) => slot.iso === lastFocus) ?? available[0]

  function navigate(event: KeyboardEvent<HTMLButtonElement>, row: number, col: number) {
    if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return
    switch (event.key) {
      case 'ArrowRight':
        col++
        break
      case 'ArrowLeft':
        col--
        break
      case 'ArrowDown':
        row++
        break
      case 'ArrowUp':
        row--
        break
      case 'Home':
        col = rows[row].findIndex((slot) => !slot.past)
        break
      case 'End':
        col = days.length - 1
        break
      default:
        return
    }
    event.preventDefault()
    const target = rows[row]?.[col]
    if (target && !target.past) document.getElementById(`slot-${target.iso}`)?.focus()
  }

  return (
    <>
      <p className="smallprint" id="slot-help">
        Gebruik de pijltjestoetsen om van dag of halfuur te wisselen. Kies met Spatie of Enter. Druk
        daarna op Tab om naar de bewaarknop te gaan.
      </p>
      {!entry && <p>Alle halfuren van deze week zijn voorbij. Kies de volgende week.</p>}
      <div className="calendar-scroll">
        <table
          className="availability"
          role="grid"
          aria-label="Mijn beschikbaarheid"
          aria-describedby="slot-help"
        >
          <thead>
            <tr>
              <th scope="col">Tijd</th>
              {days.map((d) => (
                <th scope="col" key={d.toISOString()}>
                  {d.toLocaleDateString('nl-BE', { weekday: 'short', day: 'numeric' })}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={times[i]}>
                <th scope="row">{times[i]}</th>
                {row.map(({ iso, past }, j) => (
                  <td key={iso}>
                    <button
                      id={`slot-${iso}`}
                      className="slot"
                      disabled={past}
                      aria-disabled={past || busy}
                      tabIndex={entry?.iso === iso ? 0 : -1}
                      aria-label={`${days[j].toLocaleDateString('nl-BE', { weekday: 'long', day: 'numeric', month: 'long' })} ${times[i]}`}
                      aria-pressed={slots.includes(iso)}
                      onFocus={() => setLastFocus(iso)}
                      onKeyDown={(event) => navigate(event, i, j)}
                      onClick={() => {
                        if (!busy) onToggle(iso)
                      }}
                    >
                      {slots.includes(iso) ? 'Vrij' : ''}
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
