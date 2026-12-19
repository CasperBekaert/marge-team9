'use client'
// The short film on the home page that shows what Marge does. It replaced a sound recording: users of
// both feedback rounds (docs/test-report.md) wanted to see the site explained. Nothing loads or plays
// before the user starts it. The captions and the text below say everything that is spoken.
import { useState } from 'react'

export function VideoGuide({
  name,
  title,
  transcript,
}: {
  name: string
  title: string
  transcript: string
}) {
  const [error, setError] = useState(false)
  return (
    <section className="video-guide" aria-labelledby="video-title">
      <p className="eyebrow">Liever even kijken?</p>
      <h2 id="video-title">{title}</h2>
      <video
        controls
        playsInline
        preload="none"
        poster={`/video/${name}.jpg`}
        width={1280}
        height={720}
        aria-labelledby="video-title"
        onError={() => setError(true)}
      >
        <source src={`/video/${name}.mp4`} type="video/mp4" onError={() => setError(true)} />
        <track kind="captions" src={`/video/${name}.nl.vtt`} srcLang="nl" label="Nederlands" default />
      </video>
      {error && <p role="alert">De video kon niet laden. Lees de tekst hieronder.</p>}
      <details>
        <summary>Lees de gesproken tekst</summary>
        <p>{transcript}</p>
      </details>
      <p className="smallprint">
        Getekende presentatrice en synthetische vertelstem. Video gemaakt met Claude, stem met{' '}
        <a href="https://elevenlabs.io/">ElevenLabs</a>.
      </p>
    </section>
  )
}
