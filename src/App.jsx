import { useEffect, useState } from 'react'

function getChristmasTarget(now) {
  let year = now.getFullYear()
  let target = new Date(year, 11, 24, 16, 0, 0)

  if (now >= target) {
    year += 1
    target = new Date(year, 11, 24, 16, 0, 0)
  }

  return target
}

function getCountdown(now, target) {
  const totalSeconds = Math.max(0, Math.floor((target - now) / 1000))

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  }
}

function pluralDays(days) {
  if (days === 1) return 'dzień'
  if (days % 10 >= 2 && days % 10 <= 4 && (days % 100 < 12 || days % 100 > 14)) return 'dni'
  return 'dni'
}

function pad(value) {
  return String(value).padStart(2, '0')
}

function SleighIllustration({ progress }) {
  const flightOffset = `${progress / 10 - 5}%`

  return (
    <svg className="sleigh-art" style={{ '--flight-progress': `${progress}%`, '--flight-offset': flightOffset }} viewBox="0 0 600 260" aria-hidden="true">
      <g className="reindeer reindeer-back" transform="translate(64 83)">
        <path className="reindeer-antlers" d="M59 22 64 9 73 4M65 11 58 5M72 5 71 0" />
        <ellipse className="reindeer-body" cx="34" cy="39" rx="27" ry="15" />
        <path className="reindeer-neck" d="m52 35 13-16 13 3-4 14-13 9" />
        <circle className="reindeer-head" cx="77" cy="22" r="10" />
        <circle className="reindeer-nose" cx="86" cy="24" r="3" />
        <path className="reindeer-leg" d="m23 49-3 19m15-18-1 19m14-20 5 19m12-25 7 15" />
        <path className="reindeer-tail" d="m9 37-9-6" />
      </g>
      <g className="reindeer reindeer-mid" transform="translate(159 64)">
        <path className="reindeer-antlers" d="M59 22 64 9 73 4M65 11 58 5M72 5 71 0" />
        <ellipse className="reindeer-body" cx="34" cy="39" rx="27" ry="15" />
        <path className="reindeer-neck" d="m52 35 13-16 13 3-4 14-13 9" />
        <circle className="reindeer-head" cx="77" cy="22" r="10" />
        <circle className="reindeer-nose" cx="86" cy="24" r="3" />
        <path className="reindeer-leg" d="m23 49-3 19m15-18-1 19m14-20 5 19m12-25 7 15" />
        <path className="reindeer-tail" d="m9 37-9-6" />
      </g>
      <g className="reindeer reindeer-front" transform="translate(254 76)">
        <path className="reindeer-antlers" d="M59 22 64 9 73 4M65 11 58 5M72 5 71 0" />
        <ellipse className="reindeer-body" cx="34" cy="39" rx="27" ry="15" />
        <path className="reindeer-neck" d="m52 35 13-16 13 3-4 14-13 9" />
        <circle className="reindeer-head" cx="77" cy="22" r="10" />
        <circle className="reindeer-nose" cx="86" cy="24" r="3" />
        <path className="reindeer-leg" d="m23 49-3 19m15-18-1 19m14-20 5 19m12-25 7 15" />
        <path className="reindeer-tail" d="m9 37-9-6" />
      </g>
      <path className="reins" d="M146 104c29-1 23-22 42-22m48 2c26 1 17 20 38 21m47-12c18 0 16 15 35 14" />
      <g className="sleigh">
        <path className="sleigh-runner" d="M348 153c14 20 57 23 90 14 12-4 18-12 17-20m-105 6c7 12 20 17 35 18" />
        <path className="sleigh-body" d="m352 119 95 1-13 27c-4 8-17 11-27 8l-43-13c-12-4-18-11-12-23Z" />
        <path className="sleigh-trim" d="M359 126h75m-61 16 36 10" />
        <path className="santa-coat" d="m401 119 8-38 34-4 14 41-21 7Z" />
        <path className="santa-belt" d="m405 108 44 2" />
        <circle className="santa-head" cx="426" cy="70" r="17" />
        <path className="santa-beard" d="M410 69c5 12 25 15 33 1l-2 17c-8 12-24 8-30-2Z" />
        <path className="santa-hat" d="m411 61 5-18 28 4 5 20-16-9Z" />
        <circle className="santa-hat-tip" cx="414" cy="43" r="5" />
        <path className="santa-arm" d="m408 86-17 17 12 9" />
        <path className="santa-mitten" d="m399 109 7-3 5 5-5 7-8-3Z" />
      </g>
      <path className="flight-trail" d="M52 182c84 18 153 1 220 9 41 5 74 1 99-7" />
    </svg>
  )
}

export default function App() {
  const [now, setNow] = useState(() => new Date())
  const target = getChristmasTarget(now)
  const countdown = getCountdown(now, target)
  const flightProgress = Math.floor(((now.getTime() / 1000) % 90) / 90 * 100)
  const flightDistance = Math.round(flightProgress * 40075 / 100)
  const flightLocation = flightProgress < 34 ? 'Nad Arktyką' : flightProgress < 68 ? 'Wyspy Svalbard' : 'Ocean Arktyczny'
  const dateLabel = target.toLocaleDateString('pl-PL', { weekday: 'long', day: 'numeric', month: 'long' })
  const formatDistance = new Intl.NumberFormat('pl-PL').format(flightDistance)

  useEffect(() => {
    const timerId = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timerId)
  }, [])

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="wordmark" href="#start" aria-label="Tracker Mikołaja, początek">
          <span className="wordmark-mark" aria-hidden="true">✳</span>
          <span>BIURO LOTÓW<span className="wordmark-sub">Mikołaja</span></span>
        </a>
        <div className="topbar-date">
          <span className="live-dot" aria-hidden="true" />
          <span>SEZON ŚWIĄTECZNY {target.getFullYear()}</span>
        </div>
        <a className="topbar-link" href="#lot">Śledź lot <span aria-hidden="true">↗</span></a>
      </header>

      <section className="dashboard" id="start" aria-labelledby="page-title">
        <div className="countdown-panel">
          <p className="eyebrow"><span className="eyebrow-rule" />ODLICZANIE DO WIGILII</p>
          <h1 id="page-title">Najpiękniejsza<br />noc jest coraz bliżej.</h1>
          <p className="countdown-caption">Do pierwszej gwiazdki pozostało</p>
          <div className="countdown" aria-label={`Pozostało ${countdown.days} ${pluralDays(countdown.days)}, ${countdown.hours} godzin, ${countdown.minutes} minut i ${countdown.seconds} sekund`} aria-live="off">
            <div className="countdown-days"><span>{countdown.days}</span><span className="days-label">{pluralDays(countdown.days)}</span></div>
            <div className="countdown-small">
              <span><strong>{pad(countdown.hours)}</strong><small>godz.</small></span>
              <i aria-hidden="true">:</i>
              <span><strong>{pad(countdown.minutes)}</strong><small>min.</small></span>
              <i aria-hidden="true">:</i>
              <span><strong>{pad(countdown.seconds)}</strong><small>sek.</small></span>
            </div>
          </div>

          <div className="countdown-footer">
            <span className="calendar-icon" aria-hidden="true">24</span>
            <span><strong>Wigilia</strong><small>{dateLabel}</small></span>
            <span className="footer-sparkle" aria-hidden="true">✳</span>
          </div>
        </div>

        <div className="flight-panel" id="lot" aria-label="Podgląd lotu Mikołaja">
          <div className="flight-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-rule" />CENTRUM DOWODZENIA</p>
              <h2>Mikołaj w drodze</h2>
            </div>
            <span className="flight-status"><span className="live-dot" />SYMULACJA LOTU</span>
          </div>

          <div className="flight-scene" role="img" aria-label="Ilustracja sań Mikołaja lecących po zimowym niebie">
            <div className="scene-moon" aria-hidden="true" />
            <span className="scene-star star-one" aria-hidden="true">✦</span>
            <span className="scene-star star-two" aria-hidden="true">✳</span>
            <span className="scene-star star-three" aria-hidden="true">✦</span>
            <div className="flight-path" aria-hidden="true" />
            <SleighIllustration progress={flightProgress} />
            <div className="scene-horizon" aria-hidden="true"><span /><span /><span /></div>
            <span className="scene-coordinates">POZYCJA SYMULOWANA</span>
          </div>

          <div className="flight-footer">
            <div className="flight-location"><span className="location-pin" aria-hidden="true">⌖</span><span><small>AKTUALNA LOKALIZACJA</small><strong>{flightLocation}</strong></span></div>
            <div className="flight-distance"><strong>{formatDistance}</strong><span>km / 40 075 km</span></div>
          </div>
          <div className="route-progress" role="progressbar" aria-label="Postęp trasy Mikołaja" aria-valuenow={flightProgress} aria-valuetext={`${flightProgress}% trasy`} aria-valuemin="0" aria-valuemax="100"><span style={{ width: `${flightProgress}%` }} /></div>
        </div>
      </section>

      <footer className="page-footer">
        <span>Wszystko gotowe na święta?</span>
        <span className="footer-note">NADAWANE Z BIEGUNA PÓŁNOCNEGO <span aria-hidden="true">✳</span></span>
      </footer>
    </main>
  )
}
