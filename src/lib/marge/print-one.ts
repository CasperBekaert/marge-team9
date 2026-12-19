// Prints one planner instead of the whole page. Everything beside the planner, and beside each element
// it is in, gets a class that only the print styles use (globals.css), so the screen does not change.
const CLASS = 'print-hide'

const clear = () => document.querySelectorAll(`.${CLASS}`).forEach((e) => e.classList.remove(CLASS))

export function printOnly(tool: Element | null) {
  clear()
  for (let e = tool; e && e !== document.body; e = e.parentElement) {
    for (const other of e.parentElement?.children ?? []) if (other !== e) other.classList.add(CLASS)
  }
  window.addEventListener('afterprint', clear, { once: true })
  window.print()
}
