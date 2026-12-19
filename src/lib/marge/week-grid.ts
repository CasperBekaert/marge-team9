// The week planner's grid: one row for every half hour of the day, from 0:00 to 23:30.
export const HALF_HOURS = Array.from(
  { length: 48 },
  (_, i) => `${String(Math.floor(i / 2)).padStart(2, '0')}:${i % 2 ? '30' : '00'}`,
)

const minutes = (time: string) => {
  const [h, m] = time.split(':').map(Number)
  return h * 60 + m
}

/** Midnight as an end time is the end of the day: 00:00 becomes 24:00, so it sorts after the start. */
export const endTime = (time: string) => (time === '00:00' ? '24:00' : time)

/** Half an hour later. The last row, 23:30, ends at midnight (00:00, as a time field writes it). */
export const halfHourLater = (time: string) => HALF_HOURS[(HALF_HOURS.indexOf(time) + 1) % 48]

/** Where a block stands in the grid: the row it starts at and how many rows it covers. */
export function place(block: { from: string; to: string }) {
  const start = minutes(block.from) / 30
  return { start, rows: minutes(block.to) / 30 - start }
}
