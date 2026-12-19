// The week grid and the list of chapters per subject, behind the planners on /planning.
import { describe, expect, it } from 'vitest'
import { fromFlatList } from '../../src/lib/marge/chapters'
import { endTime, HALF_HOURS, halfHourLater, place } from '../../src/lib/marge/week-grid'

describe('the week grid', () => {
  it('runs from 0:00 to 23:30 in half hours', () => {
    expect([HALF_HOURS.length, HALF_HOURS[0], HALF_HOURS[1], HALF_HOURS[47]]).toEqual([48, '00:00', '00:30', '23:30'])
  })
  it('lets the last half hour end at midnight', () => {
    expect(halfHourLater('09:00')).toBe('09:30')
    expect(halfHourLater('23:30')).toBe('00:00')
    expect(endTime('00:00')).toBe('24:00')
    expect(endTime('10:30')).toBe('10:30')
    expect(place({ from: '23:30', to: '24:00' })).toEqual({ start: 47, rows: 1 })
  })
  it('places a lesson that does not start on a half hour', () => {
    expect(place({ from: '08:15', to: '09:45' })).toEqual({ start: 16.5, rows: 3 })
  })
})

describe('the older list of chapters', () => {
  it('is grouped per subject, whatever the capitals, and keeps what is known', () => {
    const subjects = fromFlatList([
      { id: 'a', subject: 'Frans', title: 'Bloc 1', done: true },
      { id: 'b', subject: 'Economie', title: 'H1', done: false },
      { id: 'c', subject: ' frans ', title: 'Bloc 2', done: false },
    ])
    expect(subjects.map((s) => [s.name, s.chapters.map((c) => [c.title, c.done])])).toEqual([
      ['Frans', [['Bloc 1', true], ['Bloc 2', false]]],
      ['Economie', [['H1', false]]],
    ])
    expect(new Set(subjects.map((s) => s.id)).size).toBe(2)
  })
  it('is empty when nothing readable was saved', () => {
    expect(fromFlatList(null)).toEqual([])
    expect(fromFlatList([{ title: 'zonder vak' }, null])).toEqual([])
  })
})
