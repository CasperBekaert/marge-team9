// The list of what a student must know: subjects, each with its own chapters. Kept in the browser.
export type Chapter = { id: string; title: string; done: boolean }
export type ChapterSubject = { id: string; name: string; chapters: Chapter[] }

export const sameName = (a: string, b: string) =>
  a.trim().toLocaleLowerCase('nl') === b.trim().toLocaleLowerCase('nl')

/** The older list was one long list of chapters that each repeated their subject: group it. */
export function fromFlatList(value: unknown): ChapterSubject[] {
  const subjects: ChapterSubject[] = []
  if (!Array.isArray(value)) return subjects
  for (const item of value) {
    if (typeof item?.subject !== 'string' || typeof item?.title !== 'string') continue
    let subject = subjects.find((s) => sameName(s.name, item.subject))
    if (!subject) {
      subject = { id: `vak-${subjects.length + 1}`, name: item.subject.trim(), chapters: [] }
      subjects.push(subject)
    }
    subject.chapters.push({
      id: String(item.id ?? `hoofdstuk-${subjects.length}-${subject.chapters.length + 1}`),
      title: item.title,
      done: item.done === true,
    })
  }
  return subjects
}
