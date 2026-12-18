/* oxlint-disable next/no-html-link-for-pages -- Native links also work in the static export. */
/* oxlint-disable next/no-img-element -- The local brand mark has explicit dimensions. */

import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Support — Morrow',
  description:
    'Get help with Morrow, including location, forecasts, widgets, alerts and subscriptions.',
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
            model, operating system version, and what happened. A screenshot and
            the steps that led to the problem help us investigate. Please leave
            out any personal information we do not need.
          </p>
        </div>

        <section aria-labelledby="location-help">
          <h2 id="location-help">Using a different location</h2>
          <p>
            In 1.0.0, open the location menu to choose a saved place or Add
            city. In 2.0 and 2.1, open Places and search for a city or airport.
            You can search without location access. For weather where you are,
            allow Morrow to use your location while the app is open and return
            to Morrow. Android only needs approximate location.
          </p>
        </section>
        <section aria-labelledby="forecast-help">
          <h2 id="forecast-help">An older or unavailable forecast</h2>
          <p>
            Check the selected place and forecast time. In 1.0.0 you may see the
            last saved forecast and its date. On iPhone and iPad in 2.0 and 2.1
            you can see a saved forecast offline while it covers the current
            hour. After updating from 1.0.0, connect to the internet for the
            first Apple Weather forecast. Reconnect and return to the app to try
            again.
          </p>
          <p>
            If you updated from the first Android beta to 2.1, add your places
            and set your preferences again. The new app does not import them.
          </p>
        </section>
        <section aria-labelledby="preferences-help">
          <h2 id="preferences-help">Temperature and appearance</h2>
          <p>
            In Settings, choose System, Fahrenheit or Celsius in 1.0.0. In 2.0
            and 2.1, choose Automatic, Metric or Imperial, or set individual
            units. You can also change the appearance in Settings.
          </p>
        </section>
        <section aria-labelledby="widget-help">
          <h2 id="widget-help">Home Screen widgets</h2>
          <p>
            Open Morrow with an internet connection, select the place you want
            and allow its forecast to load. If a widget looks out of date after
            an update, check the place and forecast in the app. Your device
            controls when widgets refresh, so changes can take time.
          </p>
        </section>
        <section aria-labelledby="alerts-help">
          <h2 id="alerts-help">Weather alerts</h2>
          <p>
            In 1.0.0, Morrow checks National Weather Service alerts for
            supported US locations while the app is open. Morrow 2.1 on Android
            also uses the National Weather Service for US alerts. On iPhone and
            iPad, Morrow 2.0 and 2.1 use Apple Weather alerts where available.
            Follow official local warnings and emergency instructions.
          </p>
          <p>
            If you use Watches, check the selected place and connect to the
            internet so Morrow can confirm its time zone and refresh the
            forecast. Check notification permissions and background restrictions
            on Android, or notification permissions, Focus and Background App
            Refresh on iPhone and iPad. Reminders are scheduled locally and can
            be late or missed.
          </p>
        </section>
        <section aria-labelledby="plus-help">
          <h2 id="plus-help">Subscriptions and restores</h2>
          <p>
            There are no subscriptions in 1.0.0. If you bought Plus, use the
            Apple Account or Google Account you purchased with. In Morrow, open
            Settings, choose Morrow Plus, then Restore purchases. If a payment
            is pending, check its status in the store before trying again.
          </p>
          <p>
            On Android,{' '}
            <a href="https://play.google.com/store/account/subscriptions">
              manage or cancel your subscription in Google Play
            </a>
            . If no plans appear, check your connection and which account is
            active in Google Play. Plans may not be available for that account.
          </p>
          <p>
            You can{' '}
            <a href="https://apps.apple.com/account/subscriptions">
              manage or cancel with Apple
            </a>
            . On iPhone or iPad, you can also open the Settings app, tap your
            name, then tap Subscriptions. See{' '}
            <a href="https://support.apple.com/en-us/118428">
              Apple’s cancellation instructions
            </a>{' '}
            for help. Forecasts and standard widgets stay free after Plus ends.
            Read the <a href="/terms">pricing and trial terms</a>.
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
