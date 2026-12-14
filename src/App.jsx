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

export default function App() {
  const [now, setNow] = useState(() => new Date())
  const target = getChristmasTarget(now)
  const countdown = getCountdown(now, target)
  const dateLabel = target.toLocaleDateString('pl-PL', { weekday: 'long', day: 'numeric', month: 'long' })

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
          <div className="countdown" aria-label="Odliczanie do świąt">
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
            <span className="flight-status"><span className="live-dot" />LOT PRÓBNY</span>
          </div>

          <div className="flight-scene" role="img" aria-label="Ilustracja sań Mikołaja lecących po zimowym niebie">
            <div className="scene-moon" aria-hidden="true" />
            <span className="scene-star star-one" aria-hidden="true">✦</span>
            <span className="scene-star star-two" aria-hidden="true">✳</span>
            <span className="scene-star star-three" aria-hidden="true">✦</span>
            <div className="flight-path" aria-hidden="true" />
            <div className="sleigh-placeholder" aria-hidden="true">🛷 🎅</div>
            <div className="scene-horizon" aria-hidden="true"><span /><span /><span /></div>
            <span className="scene-coordinates">78° 13' N&nbsp; / &nbsp;15° 38' E</span>
          </div>

          <div className="flight-footer">
            <div className="flight-location"><span className="location-pin" aria-hidden="true">⌖</span><span><small>AKTUALNA LOKALIZACJA</small><strong>Biegun Północny</strong></span></div>
            <div className="flight-distance"><strong>0</strong><span>km / 40 075 km</span></div>
          </div>
          <div className="route-progress" role="progressbar" aria-label="Postęp trasy Mikołaja" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100"><span /></div>
        </div>
      </section>

      <footer className="page-footer">
        <span>Wszystko gotowe na święta?</span>
        <span className="footer-note">NADAWANE Z BIEGUNA PÓŁNOCNEGO <span aria-hidden="true">✳</span></span>
      </footer>
    </main>
  )
}
