export default function App() {
  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="wordmark" href="#start" aria-label="Tracker Mikołaja, początek">
          <span className="wordmark-mark" aria-hidden="true">✳</span>
          <span>BIURO LOTÓW<span className="wordmark-sub">Mikołaja</span></span>
        </a>
        <div className="topbar-date">
          <span className="live-dot" aria-hidden="true" />
          <span>SEZON ŚWIĄTECZNY 2026</span>
        </div>
        <a className="topbar-link" href="#lot">Śledź lot <span aria-hidden="true">↗</span></a>
      </header>

      <section className="dashboard" id="start" aria-labelledby="page-title">
        <div className="countdown-panel">
          <p className="eyebrow"><span className="eyebrow-rule" />ODLICZANIE DO WIGILII</p>
          <h1 id="page-title">Najpiękniejsza<br />noc jest coraz bliżej.</h1>
          <p className="countdown-caption">Do pierwszej gwiazdki pozostało</p>
          <div className="countdown" aria-label="Odliczanie do świąt">
            <div className="countdown-days"><span>10</span><span className="days-label">dni</span></div>
            <div className="countdown-small">
              <span><strong>08</strong><small>godz.</small></span>
              <i aria-hidden="true">:</i>
              <span><strong>24</strong><small>min.</small></span>
              <i aria-hidden="true">:</i>
              <span><strong>36</strong><small>sek.</small></span>
            </div>
          </div>

          <div className="countdown-footer">
            <span className="calendar-icon" aria-hidden="true">24</span>
            <span><strong>Wigilia</strong><small>czwartek, 24 grudnia</small></span>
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
