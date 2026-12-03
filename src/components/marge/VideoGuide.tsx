// The one-minute explainer video on the home page. It replaced the audio-only intro after our first
// user test (D6, B1): the user preferred to see what the site does. It never plays by itself, it has
// Dutch captions, and the spoken text is on the page too, for anyone who cannot or will not watch.
export function VideoGuide({ title, transcript }: { title: string; transcript: string }) {
  return (
    <section className="audio-guide video-guide" aria-labelledby="video-guide-title">
      <div className="audio-label">
        <span aria-hidden="true">▶</span>
        <div>
          <p className="eyebrow">Liever even kijken?</p>
          <h2 id="video-guide-title">{title}</h2>
        </div>
      </div>
      <video
        controls
        preload="none"
        playsInline
        poster="/video/marge-uitleg-poster.jpg"
        width={1280}
        height={720}
        aria-describedby="video-guide-credit"
      >
        <source src="/video/marge-uitleg.mp4" type="video/mp4" />
        <track kind="captions" src="/video/marge-uitleg.vtt" srcLang="nl" label="Nederlands" />
        Je browser kan deze video niet tonen. Lees de gesproken tekst hieronder.
      </video>
      <details>
        <summary>Lees de gesproken tekst</summary>
        <p>{transcript}</p>
      </details>
      <p id="video-guide-credit" className="smallprint">
        Een minuut, met ondertitels · getekende presentatrice · synthetische vertelstem gemaakt met{' '}
        <a href="https://elevenlabs.io/">ElevenLabs</a>.
      </p>
    </section>
  )
}
