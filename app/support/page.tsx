/* oxlint-disable next/no-html-link-for-pages -- Native links also work in the static export. */
/* oxlint-disable next/no-img-element -- The local brand mark has explicit dimensions. */

import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Support — Morrow',
  description:
    'Get help with Morrow, including location, forecasts, settings, and Home Screen widgets.',
};

export default function SupportPage() {
  return (
    <div className="morrow-site privacy-page">
      <a className="skip-link" href="#support">
        Skip to support
      </a>
      <header className="site-header shell privacy-header">
        <a href="/" className="wordmark" aria-label="Morrow home">
          <img src="/morrow.png" width="34" height="34" alt="" />
          Morrow
        </a>
        <a href="/" className="privacy-back">
          <ArrowLeft size={16} aria-hidden="true" /> Back to Morrow
        </a>
      </header>

      <main id="support" className="privacy-content shell">
        <div className="privacy-intro">
          <h1>Morrow support</h1>
          <p className="privacy-lead">Something not looking right?</p>
          <p>
            Email{' '}
            <a href="mailto:support@hellomorrow.app">support@hellomorrow.app</a>{' '}
            for help or to share feedback. Include your Morrow version, device
            model, iOS version, and what happened. A screenshot and the steps
            that led to the problem help us investigate. Please leave out any
            personal information we do not need.
          </p>
        </div>

        <section aria-labelledby="location-help">
          <h2 id="location-help">Using a different location</h2>
          <p>
            In Places, search for a city or airport and tap the result. You can
            use saved cities without location access. For My Location, check
            Location Services and allow access while using Morrow. Return to
            Morrow to refresh. Use Edit in Places to remove a saved city.
          </p>
        </section>
        <section aria-labelledby="forecast-help">
          <h2 id="forecast-help">An older or unavailable forecast</h2>
          <p>
            Updating from 1.0? Your saved cities and preferences carry over.
            Connect to the internet to get the first Apple Weather forecast.
            When offline, Morrow can show a saved forecast while it still covers
            the current hour. Check the selected place, reconnect and return to
            Forecast. New forecasts need a connection.
          </p>
        </section>
        <section aria-labelledby="preferences-help">
          <h2 id="preferences-help">Units and appearance</h2>
          <p>
            In Settings, choose Automatic, Metric or Imperial, or change
            individual units. Sky changes with daylight. Choose Light, Dark or
            follow your device. In My Day, tap the pencil to adjust your
            personal lens.
          </p>
        </section>
        <section aria-labelledby="widget-help">
          <h2 id="widget-help">Widgets</h2>
          <p>
            Small and medium forecast widgets follow your selected place. Plus
            also includes a personal lens widget for the Home Screen and
            rectangular Lock Screen. If weather is missing, open Morrow, select
            a place and let the forecast load. iOS decides when widgets update.
          </p>
        </section>
        <section aria-labelledby="alerts-help">
          <h2 id="alerts-help">Watches and weather alerts</h2>
          <p>
            Tap the plus button in Watches to choose a rule. Watches require
            Plus and follow the selected place. If its time zone is unavailable,
            connect to the internet and return to Morrow. Check notification
            permission, Focus and Background App Refresh in device settings.
            Local reminders depend on forecast updates and can be late or
            missed. The free Forecast shows weather alerts where available.
            Follow official emergency instructions.
          </p>
        </section>
        <section aria-labelledby="plus-help">
          <h2 id="plus-help">Subscriptions and restores</h2>
          <p>
            Use the Apple Account you purchased with. Open Settings in Morrow,
            then Morrow Plus and Restore Purchases. For an active plan, choose
            Manage subscription or{' '}
            <a href="https://apps.apple.com/account/subscriptions">
              manage it with Apple
            </a>
            . Check pending purchases with Apple before trying again. When Plus
            ends, your first personal lens, forecasts and standard widgets stay
            free. See <a href="/terms">pricing and trial terms</a>.
          </p>
        </section>
        <section aria-labelledby="privacy-help">
          <h2 id="privacy-help">Privacy questions</h2>
          <p>
            Read the <a href="/privacy">privacy policy</a> for how Morrow
            handles location and weather data. Send privacy questions or
            requests to{' '}
            <a href="mailto:privacy@hellomorrow.app">privacy@hellomorrow.app</a>
            .
          </p>
        </section>
      </main>

      <footer className="site-footer shell">
        <span>© 2026 Morrow</span>
        <div className="footer-links">
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="/">Back to Morrow</a>
        </div>
      </footer>
    </div>
  );
}
