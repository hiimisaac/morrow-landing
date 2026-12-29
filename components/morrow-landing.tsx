'use client';

/* oxlint-disable next/no-img-element -- The native app icon is a small locally hosted asset. */
/* oxlint-disable next/no-html-link-for-pages -- Static export links also work without JavaScript. */

import { useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { AppStoreLink } from '@/components/app-store-link';
import { ProductScreen } from '@/components/product-screen';
import {
  afternoon,
  chartPath,
  evening,
  lastHour,
  point,
  sample,
} from '@/lib/sky';

const curve = chartPath();

function Daylight({
  hour,
  onHour,
}: {
  hour: number;
  onHour: (hour: number) => void;
}) {
  const { time, temperature, condition } = sample(hour);
  const marker = point(hour);
  return (
    <div className="timeline">
      <div className="timeline-caption">
        <label htmlFor="hour">Sample forecast · °F</label>
        <span>Slide to change the hour</span>
      </div>
      <div className="time-track">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d={curve}
            stroke="currentColor"
            strokeWidth="1.8"
            vectorEffect="non-scaling-stroke"
            fill="none"
          />
        </svg>
        <div
          className="marker"
          style={{ left: marker.x + '%' }}
          aria-hidden="true"
        >
          <span style={{ top: marker.y + '%' }} />
        </div>
        <input
          id="hour"
          type="range"
          min="0"
          max={lastHour}
          value={hour}
          aria-valuetext={
            time + ', ' + temperature + ' degrees Fahrenheit, ' + condition
          }
          onChange={(event) => onHour(Number(event.currentTarget.value))}
        />
      </div>
      <div className="hour-labels" aria-hidden="true">
        {[0, 3, 6, 9, 12, 15, 18].map((value) => (
          <span key={value} style={{ left: point(value).x + '%' }}>
            {sample(value).time}
          </span>
        ))}
      </div>
    </div>
  );
}

export function MorrowLanding() {
  const [hour, setHour] = useState(afternoon);
  const { temperature, time, night, condition } = sample(hour);

  return (
    <div className={night ? 'morrow-site dark' : 'morrow-site'}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <section className="opening" aria-labelledby="hero">
        <header className="site-header shell">
          <a href="/" className="wordmark" aria-label="Morrow home">
            <img src="/morrow.png" alt="" width="42" height="42" />
            Morrow
          </a>
          <nav aria-label="Main navigation">
            <a href="#app">The app</a>
            <a href="#plus">Morrow Plus</a>
            <a href="/support">Support</a>
            <button
              type="button"
              className="appearance"
              aria-label="Night preview"
              aria-pressed={night}
              onClick={() => setHour(night ? afternoon : evening)}
            >
              {night ? (
                <Sun size={22} aria-hidden="true" />
              ) : (
                <Moon size={21} aria-hidden="true" />
              )}
            </button>
          </nav>
        </header>
        <div id="main" tabIndex={-1} className="hero shell">
          <div className="day-art" aria-hidden="true">
            <div className="disc" />
            <div
              className="clouds"
              style={{
                transform: 'translateX(' + (hour - afternoon) * 1.3 + '%)',
              }}
            />
          </div>
          <h1 id="hero">
            Your day.
            <br />
            Beautifully clear.
          </h1>
          <div className="reading" aria-hidden="true">
            <div className="degrees">
              {temperature}
              <span>°</span>
            </div>
            <div className="conditions">
              {time} · {condition}
            </div>
          </div>
          <div className="intro">
            <p>
              Weather for iPhone and iPad. See the hours ahead and find the
              right time for the things you love.
            </p>
            <AppStoreLink />
            <small>Free with optional Morrow Plus</small>
          </div>
        </div>
        <div className="shell horizon">
          <Daylight hour={hour} onHour={setHour} />
        </div>
      </section>
      <main>
        <ProductScreen night={night} />
        <section className="membership" id="plus" aria-labelledby="plus-title">
          <div className="shell">
            <div>
              <h2 id="plus-title">Morrow Plus</h2>
              <p>
                Forecasts and standard Home Screen widgets are free. No ads or
                Morrow account required.
              </p>
              <AppStoreLink />
            </div>
            <div className="billing">
              <p>
                Plus adds personal lenses, Watches and personal lens widgets for
                your Home Screen and Lock Screen.
              </p>
              <p>
                In Morrow 2.0 and 2.1, your first personal lens is free.
                Starting with Morrow 2.3 on iPhone and iPad, you need Plus to
                save new Custom Lenses. If you upgrade from 2.1, your first
                personal lens stays free.
              </p>
              <p>
                <strong>$2.99 monthly or $19.99 annually in the US.</strong>{' '}
                Eligible annual subscribers get seven days free, then pay $19.99
                per year. Both plans renew automatically until canceled.
              </p>
              <a href="/terms">Subscription terms</a>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer shell">
        <span>© 2026 Morrow</span>
        <div className="footer-links">
          <a href="/changelog">Changelog</a>
          <a href="/support">Support</a>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
        </div>
      </footer>
    </div>
  );
}
