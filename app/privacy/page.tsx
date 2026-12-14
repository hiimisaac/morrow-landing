/* oxlint-disable next/no-html-link-for-pages -- Native links keep static export navigation independent of the client router. */

/* oxlint-disable next/no-img-element -- The locally hosted brand mark has explicit dimensions. */

import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy policy — Morrow',
  description:
    'How Morrow handles location, forecasts, optional alerts, and information shared through the website and App Store app.',
};

const sections = [
  ['website', 'The website'],
  ['weather', 'Location and weather'],
  ['device', 'Information on your device'],
  ['alerts', 'Alerts and notifications'],
  ['app-store', 'The App Store and contacting us'],
  ['providers', 'Service providers and sharing'],
  ['retention', 'How long information stays'],
  ['choices', 'Your choices and rights'],
  ['updates', 'Changes and contact'],
] as const;

export default function PrivacyPage() {
  return (
    <div className="morrow-site privacy-page">
      <a className="skip-link" href="#privacy-policy">
        Skip to privacy policy
      </a>
      <header className="site-header shell privacy-header">
        <a href="/" className="wordmark" aria-label="Morrow home">
          <img src="/favicon.svg" width="34" height="34" alt="" />
          Morrow
        </a>
        <a href="/" className="privacy-back">
          <ArrowLeft size={16} aria-hidden="true" /> Back to Morrow
        </a>
      </header>

      <main id="privacy-policy" className="privacy-content shell">
        <div className="privacy-intro">
          <p className="eyebrow">A little clarity</p>
          <h1>Privacy policy</h1>
          <p className="privacy-date">
            Last updated <time dateTime="2026-12-14">December 14, 2026</time>
          </p>
          <p className="privacy-lead">
            Weather needs a place. It doesn’t need an advertising profile.
          </p>
          <p>
            This policy explains how Morrow (“we,” “us,” or “our”) handles
            information at hellomorrow.app and in Morrow for iPhone and iPad.
            Isaac Barham provides Morrow. The services that process your
            information depend on which version you use. For privacy questions
            or requests, email{' '}
            <a href="mailto:privacy@hellomorrow.app">privacy@hellomorrow.app</a>
            .
          </p>
          <p>
            We do not sell personal information or use it for targeted
            advertising. The app and website do not include advertising trackers
            or analytics SDKs. Weather providers, hosting services, and Apple’s
            platform services still process information as described below.
          </p>
        </div>

        <nav className="privacy-contents" aria-label="In this policy">
          <p className="eyebrow">In this policy</p>
          <ol>
            {sections.map(([id, title]) => (
              <li key={id}>
                <a href={`#${id}`}>{title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <section id="website" aria-labelledby="website-title">
          <h2 id="website-title">1. The website</h2>
          <p>
            Website previews use sample forecasts to illustrate the app. The
            website does not ask for your location or connect to the app’s
            weather or notification services. Your browser may cache the files
            needed to display the site.
          </p>
          <p>
            Cloudflare hosts and delivers the website. When you visit, it
            processes technical information such as your IP address, requested
            pages, and request and device details to deliver content, maintain
            reliability, and protect the service. The landing page does not set
            advertising or analytics cookies. Infrastructure providers may
            process security and operational data under their own policies.
          </p>
        </section>

        <section id="weather" aria-labelledby="weather-title">
          <h2 id="weather-title">2. Location and weather</h2>
          <p>
            Both versions let you search for a place without sharing your device
            location. If you allow location access, Morrow can use your
            coordinates to get local weather and ask Apple for the place name.
            Your permission settings determine whether your location is precise
            or approximate. Morrow does not continuously track your movements.
          </p>
          <p>
            <strong>Morrow 1.0.0.</strong> Open-Meteo receives your search text
            for place suggestions and the selected place’s coordinates for
            forecasts, air quality and UV information. For supported US
            locations, the app also sends coordinates to the National Weather
            Service to check active alerts while the app is open.
          </p>
          <p>
            <strong>Morrow 2.0.</strong> Apple Maps receives your search text to
            find places. Morrow can send coordinates to Apple to look up a place
            name and time zone. Apple Weather receives coordinates to provide
            forecasts and available weather alerts.
          </p>
          <p>
            These requests go from your device to the relevant providers. They
            also receive connection information such as your IP address.
          </p>
        </section>

        <section id="device" aria-labelledby="device-title">
          <h2 id="device-title">3. Information on your device</h2>
          <p>
            Morrow stores saved places, coordinates, preferences and recent
            forecasts on your device. Neither version requires a Morrow account.
            Your device backups may include app data. Background updates can
            reuse saved coordinates without requesting a new device location.
            Your operating system decides when updates run.
          </p>
          <p>
            In 1.0.0, widgets receive place labels and forecast values without
            coordinates. In 2.0, the app and widgets use shared storage on your
            device for places, coordinates, forecasts, preferences and
            subscription access. The app also stores your personalized settings,
            notification rules, forecast changes and review prompt history
            locally.
          </p>
        </section>

        <section id="alerts" aria-labelledby="alerts-title">
          <h2 id="alerts-title">4. Alerts and notifications</h2>
          <p>
            Morrow 1.0.0 checks weather alerts while the app is open. In 2.0, if
            you enable optional reminders and allow notifications, Morrow
            schedules them on your device using the selected place’s forecast.
            Neither version uses a Morrow push notification service.
          </p>
          <p>
            Widgets and notifications can show a place or personal plans on your
            screen. You can change notification previews and remove widgets in
            your device settings or on your Home Screen.
          </p>
        </section>

        <section id="app-store" aria-labelledby="app-store-title">
          <h2 id="app-store-title">5. The App Store and contacting us</h2>
          <p>
            Morrow is distributed through the Apple App Store. Apple’s privacy
            policy governs information it processes for your Apple Account,
            purchases, downloads, and App Store use. Morrow 1.0.0 has no
            subscriptions. Where Morrow Plus is available in 2.0, Apple handles
            payments and tells the app about your subscription status. Morrow
            does not receive your payment details. See{' '}
            <a href="https://www.apple.com/legal/privacy/">
              Apple’s privacy policy
            </a>{' '}
            for details and available choices.
          </p>
          <p>
            In 2.0, Send Feedback opens an editable email draft with your app
            version, device model and system version. It does not add your
            location. If you email us, we receive your email address and
            anything you include in the message. We use this information to
            respond, provide support, and handle your request. Please only send
            the information needed for us to help.
          </p>
        </section>

        <section id="providers" aria-labelledby="providers-title">
          <h2 id="providers-title">6. Service providers and sharing</h2>
          <p>
            These providers may keep operational and security logs. Their
            privacy notices describe how they handle your information.
          </p>
          <ul>
            <li>
              <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare</a>{' '}
              delivers and protects the website.
            </li>
            <li>
              <a href="https://www.apple.com/legal/privacy/">Apple</a> provides
              platform services and App Store distribution for both versions,
              plus map search, weather and purchases in 2.0.
            </li>
            <li>
              In 1.0.0 only,{' '}
              <a href="https://open-meteo.com/en/terms">Open-Meteo</a> provides
              place search and weather information, and the{' '}
              <a href="https://www.weather.gov/privacy">
                National Weather Service
              </a>{' '}
              provides US alerts.
            </li>
          </ul>
          <p>
            Providers may process information in countries other than the one
            where you live. We may also disclose information when required by
            law or necessary to protect the security and rights of our users and
            service. We use HTTPS for network requests, but no storage or
            transmission method is completely secure.
          </p>
        </section>

        <section id="retention" aria-labelledby="retention-title">
          <h2 id="retention-title">7. How long information stays</h2>
          <ul>
            <li>
              <strong>On your device.</strong> Preferences and saved places
              remain until you change them or remove app data. New forecasts
              replace older ones. Removing a saved place takes it out of your
              list. Cached and widget data may remain until refreshed or
              cleared. Your device backup settings govern backup copies.
            </li>
            <li>
              <strong>Updates and subscriptions.</strong> Data from 1.0.0 may
              remain on your device after an update. In 2.0, personalized
              settings and notification rules can remain saved locally after
              Plus ends. Deleting the app and its data removes local records. It
              does not cancel an App Store subscription.
            </li>
            <li>
              <strong>Support and feedback.</strong> We keep information needed
              to resolve your request, investigate issues, and maintain
              necessary records. You can ask us to delete it. Information held
              by Apple and other providers is also subject to their retention
              policies.
            </li>
            <li>
              <strong>Operational records.</strong> Hosting, weather, and alert
              providers retain technical logs according to their service
              settings and policies. For 1.0.0 requests,{' '}
              <a href="https://open-meteo.com/en/terms">Open-Meteo</a> says its
              troubleshooting logs may include coordinates and are deleted after
              90 days. Deleting app data does not delete those providers’ logs.
              Some information may need to be retained to meet legal obligations
              or resolve security issues.
            </li>
          </ul>
        </section>

        <section id="choices" aria-labelledby="choices-title">
          <h2 id="choices-title">8. Your choices and rights</h2>
          <p>
            You can revoke location permission in your device settings and
            continue using place search. You can remove saved places in Morrow,
            manage background refresh and notifications in your device settings,
            and remove local app data through your operating system. Manage
            backups separately. In 2.0 you can also disable reminders in the app
            and{' '}
            <a href="https://apps.apple.com/account/subscriptions">
              manage subscriptions with Apple
            </a>
            .
          </p>
          <p>
            Depending on where you live, you may have rights to access, correct,
            delete, or receive a copy of your personal information, to object to
            or restrict certain processing, or to withdraw consent. Email{' '}
            <a href="mailto:privacy@hellomorrow.app">privacy@hellomorrow.app</a>{' '}
            to make a request. We may need limited information to verify that a
            request relates to you. You may also have the right to complain to
            your local data protection authority.
          </p>
          <p>
            Morrow is a general-audience weather service. If you believe a child
            has provided personal information that we should remove, please
            contact us.
          </p>
        </section>

        <section id="updates" aria-labelledby="updates-title">
          <h2 id="updates-title">9. Changes and contact</h2>
          <p>
            We will update this page when our practices change and revise the
            date above. Where required, we will provide additional notice or ask
            for consent before making a material change.
          </p>
          <p>
            For questions about this policy or your information, contact Morrow
            at{' '}
            <a href="mailto:privacy@hellomorrow.app">privacy@hellomorrow.app</a>
            .
          </p>
        </section>
      </main>

      <footer className="site-footer shell">
        <a href="/" className="wordmark">
          Morrow
        </a>
        <span>© 2026 Morrow. A fresh outlook.</span>
        <div className="footer-links">
          <a href="/support">Support</a>
          <a href="/terms">Terms</a>
          <a href="mailto:privacy@hellomorrow.app">Privacy questions</a>
          <a href="/">Back to Morrow</a>
        </div>
      </footer>
    </div>
  );
}
