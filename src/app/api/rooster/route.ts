// Fetches a TimeEdit subscription link for the week planner on /planning.
//
// WHY a server route: a browser may not read TimeEdit's .ics file from another site, so the server
// fetches it and hands the text back. It stores nothing: no link, no timetable, no log line. The link
// arrives in the request body, not in the address, so it does not end up in Vercel's request logs.
import { allowRequest, clientKey } from '@/tasks/book-slot/guards'
import { getPayload } from 'payload'
import config from '@/payload.config'
import { isTimeEditUrl, normaliseTimeEditUrl } from '@/lib/marge/timetable'

export const dynamic = 'force-dynamic'

const MAX_BYTES = 2_000_000

const answer = (data: unknown, status = 200) =>
  Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } })

export async function POST(request: Request) {
  const origin = request.headers.get('origin')
  if (origin && origin !== new URL(request.url).origin)
    return answer({ error: 'Dit verzoek komt niet van Marge.' }, 403)
  if (Number(request.headers.get('content-length') || 0) > 5000)
    return answer({ error: 'Die link is te lang.' }, 413)

  let link = ''
  try {
    const body = await request.json()
    link = typeof body.url === 'string' ? normaliseTimeEditUrl(body.url) : ''
  } catch {
    return answer({ error: 'Plak je TimeEdit-link in het veld.' }, 400)
  }
  if (!isTimeEditUrl(link))
    return answer(
      { error: 'Dit is geen TimeEdit-link. Kopieer de link achter Abonneren in je rooster.' },
      400,
    )

  const payload = await getPayload({ config })
  if (!(await allowRequest(`rooster:${clientKey(request.headers)}`, 20, 1, { payload })))
    return answer({ error: 'Even te veel verzoeken. Probeer over een minuut opnieuw.' }, 429)

  try {
    // redirect: 'manual' so a link cannot send the server on to another host.
    const res = await fetch(link, {
      redirect: 'manual',
      headers: { Accept: 'text/calendar' },
      signal: AbortSignal.timeout(8000),
      cache: 'no-store',
    })
    if (!res.ok)
      return answer(
        { error: 'TimeEdit gaf geen rooster terug. Kopieer de link opnieuw via Abonneren.' },
        502,
      )
    const text = await res.text()
    if (text.length > MAX_BYTES)
      return answer(
        { error: 'Dit rooster is te groot. Kies in TimeEdit een kortere periode.' },
        413,
      )
    if (!/BEGIN:VCALENDAR/i.test(text))
      return answer(
        { error: 'Op deze link staat geen rooster. Kopieer de link via Abonneren.' },
        422,
      )
    return new Response(text, {
      headers: { 'Content-Type': 'text/calendar; charset=utf-8', 'Cache-Control': 'no-store' },
    })
  } catch {
    return answer(
      { error: 'TimeEdit antwoordde niet op tijd. Probeer het zo meteen opnieuw.' },
      504,
    )
  }
}
