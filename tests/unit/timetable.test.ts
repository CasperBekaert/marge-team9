import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import {
  isTimeEditUrl,
  lessonsForWeek,
  normaliseTimeEditUrl,
  parseIcs,
  pickWeek,
  weekOf,
} from '../../src/lib/marge/timetable'

const cal = (...events: string[]) =>
  ['BEGIN:VCALENDAR', 'VERSION:2.0', ...events, 'END:VCALENDAR'].join('\r\n')
const event = (lines: string[]) => ['BEGIN:VEVENT', ...lines, 'END:VEVENT'].join('\r\n')

describe('TimeEdit timetable import', () => {
  it('accepts only https links on TimeEdit, and turns webcal into https', () => {
    expect(isTimeEditUrl('https://cloud.timeedit.net/ugent/web/x/ri123.ics')).toBe(true)
    expect(isTimeEditUrl('http://cloud.timeedit.net/ugent/web/x/ri123.ics')).toBe(false)
    expect(isTimeEditUrl('https://cloud.timeedit.net.evil.example/x.ics')).toBe(false)
    expect(isTimeEditUrl('https://user:pw@cloud.timeedit.net/x.ics')).toBe(false)
    expect(isTimeEditUrl('niet eens een link')).toBe(false)
    expect(normaliseTimeEditUrl(' webcal://cloud.timeedit.net/ugent/a.ics ')).toBe(
      'https://cloud.timeedit.net/ugent/a.ics',
    )
  })

  it('reads UTC times and Brussels times, unfolds long lines and skips all-day items', () => {
    const text = cal(
      // 08:15 UTC on a winter Monday is 09:15 in Brussels.
      event([
        'DTSTART:20261207T081500Z',
        'DTEND:20261207T101500Z',
        'SUMMARY:Economie I\\, hoorc',
        ' ollege',
      ]),
      event([
        'DTSTART;TZID=Europe/Brussels:20261209T140000',
        'DTEND;TZID=Europe/Brussels:20261209T160000',
        'SUMMARY:Statistiek',
      ]),
      event(['DTSTART;VALUE=DATE:20261208', 'DTEND;VALUE=DATE:20261209', 'SUMMARY:Vrije dag']),
    )
    const events = parseIcs(text)
    expect(events.map((e) => e.title)).toEqual(['Economie I, hoorcollege', 'Statistiek'])
    expect(lessonsForWeek(events, '2026-12-07')).toEqual([
      { day: 0, from: '09:15', to: '11:15', name: 'Economie I, hoorcollege' },
      { day: 2, from: '14:00', to: '16:00', name: 'Statistiek' },
    ])
  })

  it('uses summer time in spring', () => {
    const events = parseIcs(
      cal(event(['DTSTART:20270412T070000Z', 'DTEND:20270412T090000Z', 'SUMMARY:Recht'])),
    )
    expect(lessonsForWeek(events, '2027-04-12')[0]).toMatchObject({ from: '09:00', to: '11:00' })
  })

  it('picks this week, else the next week with lessons, else the last one', () => {
    const events = parseIcs(
      cal(
        event(['DTSTART:20261207T080000Z', 'DTEND:20261207T090000Z', 'SUMMARY:A']),
        event(['DTSTART:20270215T080000Z', 'DTEND:20270215T090000Z', 'SUMMARY:B']),
      ),
    )
    expect(weekOf(new Date('2026-12-13T20:00:00Z'))).toBe('2026-12-07')
    expect(pickWeek(events, new Date('2026-12-09T12:00:00Z'))).toBe('2026-12-07')
    expect(pickWeek(events, new Date('2026-12-20T12:00:00Z'))).toBe('2027-02-15')
    expect(pickWeek(events, new Date('2027-06-01T12:00:00Z'))).toBe('2027-02-15')
    expect(pickWeek([], new Date())).toBeNull()
  })

  it('refuses text that is not a calendar', () => {
    expect(() => parseIcs('<html>Log in</html>')).toThrow()
  })

  it('reads the made-up example timetable on the site', () => {
    const events = parseIcs(readFileSync('public/voorbeeld/timeedit-voorbeeld.ics', 'utf8'))
    const week = pickWeek(events, new Date('2026-12-09T12:00:00Z'))
    expect(week).toBe('2026-12-07')
    const lessons = lessonsForWeek(events, week!)
    expect(lessons).toHaveLength(7)
    expect(lessons[0]).toMatchObject({ day: 0, from: '08:30', to: '11:30' })
  })
})
