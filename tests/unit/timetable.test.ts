// The timetable import of the week planner: reading an .ics file and choosing what fits.
import { describe, expect, it } from 'vitest'
import { lessonsThatFit, mondayOf, readTimetable, weeksOf } from '../../src/lib/marge/timetable'

const file = (...events: string[]) =>
  ['BEGIN:VCALENDAR', 'VERSION:2.0', ...events.flatMap((e) => ['BEGIN:VEVENT', e, 'END:VEVENT']), 'END:VCALENDAR'].join('\r\n')
const event = (start: string, end: string, summary = 'Economie') => `DTSTART${start}\r\nDTEND${end}\r\nSUMMARY:${summary}`

describe('readTimetable', () => {
  it('converts UTC to Brussels time, in winter and in summer', () => {
    const { lessons } = readTimetable(
      file(event(':20260209T080000Z', ':20260209T093000Z'), event(':20260504T080000Z', ':20260504T093000Z')),
    )
    expect(lessons.map((l) => [l.date, l.day, l.from, l.to])).toEqual([
      ['2026-02-09', 0, '09:00', '10:30'],
      ['2026-05-04', 0, '10:00', '11:30'],
    ])
  })

  it('keeps a time that is already local', () => {
    const { lessons } = readTimetable(file(event(';TZID=Europe/Brussels:20260211T130000', ';TZID=Europe/Brussels:20260211T143000')))
    expect(lessons[0]).toMatchObject({ day: 2, from: '13:00', to: '14:30' })
  })

  it('joins folded lines and reads escaped commas', () => {
    const { lessons } = readTimetable(file(event(':20260211T130000', ':20260211T143000', 'Statistiek\\, hoor\r\n college')))
    expect(lessons[0].name).toBe('Statistiek, hoorcollege')
  })

  it('leaves out whole days, cancelled lessons and lessons without an end, and counts them', () => {
    const found = readTimetable(
      file(
        event(';VALUE=DATE:20260211', ';VALUE=DATE:20260212'),
        event(':20260211T130000', ':20260211T143000') + '\r\nSTATUS:CANCELLED',
        'DTSTART:20260211T130000\r\nSUMMARY:Zonder einde',
      ),
    )
    expect(found).toEqual({ lessons: [], skipped: 3 })
  })

  it('does not read the text of an alarm as the name of the lesson', () => {
    const { lessons } = readTimetable(
      file(event(':20260211T130000', ':20260211T143000') + '\r\nBEGIN:VALARM\r\nSUMMARY:Herinnering\r\nEND:VALARM'),
    )
    expect(lessons[0].name).toBe('Economie')
  })

  it('refuses a file that is not a calendar', () => {
    expect(() => readTimetable('hallo')).toThrow()
  })
})

describe('choosing a week', () => {
  const { lessons } = readTimetable(
    file(
      event(':20260209T090000', ':20260209T103000', 'A'),
      event(':20260209T100000', ':20260209T113000', 'B'),
      event(':20260215T090000', ':20260215T100000', 'Zondag'),
      event(':20260216T090000', ':20260216T100000', 'Week later'),
    ),
  )

  it('counts the lessons per week, Monday to Sunday', () => {
    expect(mondayOf('2026-02-15')).toBe('2026-02-09')
    expect(weeksOf(lessons)).toEqual([
      { monday: '2026-02-09', count: 3 },
      { monday: '2026-02-16', count: 1 },
    ])
  })

  it('never adds a lesson over a block or over another lesson', () => {
    const { fits, overlapping } = lessonsThatFit(lessons, '2026-02-09', [{ day: 6, from: '09:30', to: '12:00' }])
    expect(fits.map((l) => l.name)).toEqual(['A'])
    expect(overlapping).toBe(2)
  })

  it('adds nothing when the same week is imported again', () => {
    const first = lessonsThatFit(lessons, '2026-02-16', [])
    expect(lessonsThatFit(lessons, '2026-02-16', first.fits).fits).toEqual([])
  })
})
