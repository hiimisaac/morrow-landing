/* oxlint-disable next/no-html-link-for-pages -- Native links also work in the static export. */
/* oxlint-disable next/no-img-element -- The local brand mark has explicit dimensions. */

import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms of use — Morrow',
  description: 'The terms for using Morrow and Morrow Plus.',
};

export default function TermsPage() {
  return (
    <div className="morrow-site privacy-page">
      <a className="skip-link" href="#terms">
        Skip to terms of use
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

      <main id="terms" className="privacy-content shell">
        <div className="privacy-intro">
          <h1>Terms of use</h1>
          <p className="privacy-date">
            Last updated <time dateTime="2026-12-29">December 29, 2026</time>
          </p>
          <p>
            Isaac Barham provides Morrow. On iPhone and iPad, Morrow is licensed
            to you under Apple’s{' '}
            <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">
              Licensed Application End User License Agreement
            </a>
            . The{' '}
            <a href="https://play.google.com/about/play-terms/">
              Google Play Terms of Service
            </a>{' '}
            apply when you download Morrow or purchase Plus through Google Play.
          </p>
        </div>

        <section aria-labelledby="weather-terms">
          <h2 id="weather-terms">Weather information</h2>
          <p>
            <strong>
              YOUR USE OF THIS REAL TIME WEATHER GUIDANCE APPLICATION OR WEBSITE
              IS AT YOUR SOLE RISK. WEATHER DATA MAY NOT BE ACCURATE.
            </strong>
          </p>
          <p>
            Morrow 2.1 on Android and Morrow 1.0.0 on iPhone and iPad use{' '}
            <a href="https://open-meteo.com/">Open-Meteo</a> for weather and the
            National Weather Service for supported US alerts. Morrow 2.0 and 2.1
            on iPhone and iPad use Apple Weather and its{' '}
            <a href="https://weatherkit.apple.com/legal-attribution.html">
              data sources
            </a>
            . Forecasts can change. Updates and notifications may be delayed or
            missed. Follow official local warnings and emergency instructions.
          </p>
        </section>
        <section aria-labelledby="plus-terms">
          <h2 id="plus-terms">Morrow Plus</h2>
          <p>
            Morrow 1.0.0 has no subscriptions. In 2.0 and 2.1, forecasts,
            standard widgets and your first personal Lens are free. Where
            available, a Plus subscription lets you save more personal Lenses,
            use Watches and choose a Lens for your widget.
          </p>
          <p>
            Starting with Morrow 2.3 on iPhone and iPad, forecasts and standard
            widgets are free. Where available, you need Morrow Plus to save new
            Custom Lenses. If you upgrade from 2.1, you can keep viewing and
            editing your first personal lens without a subscription.
          </p>
          <p>
            <strong>Google Play.</strong> If plans are available on your Android
            device, Google Play shows the price, billing period and any trial
            before you subscribe. Google Play charges you when you subscribe or
            when your free trial ends. Your subscription renews automatically.
            To avoid the next charge,{' '}
            <a href="https://play.google.com/store/account/subscriptions">
              cancel in Google Play
            </a>{' '}
            before the trial or current billing period ends. See{' '}
            <a href="https://support.google.com/googleplay/answer/2479637">
              Google Play’s refund policies
            </a>{' '}
            for help with a charge.
          </p>
          <p>
            <strong>App Store.</strong> In the US, Plus costs $2.99 per month or
            $19.99 per year. The monthly plan has no free trial. Eligible annual
            subscribers get seven days free, then pay $19.99 per year unless
            canceled. The App Store shows your local price and trial eligibility
            before purchase.
          </p>
          <p>
            Apple charges your Apple Account when you confirm a purchase or when
            a free trial ends. Both plans renew automatically. To avoid the next
            charge, cancel at least 24 hours before the trial or current billing
            period ends. You can{' '}
            <a href="https://apps.apple.com/account/subscriptions">
              manage or cancel your subscription with Apple
            </a>
            . Apple handles{' '}
            <a href="https://reportaproblem.apple.com/">refund requests</a>.
          </p>
          <p>
            Deleting Morrow does not cancel your subscription. Use the store
            where you subscribed to manage it.
          </p>
        </section>
        <section aria-labelledby="contact-terms">
          <h2 id="contact-terms">Contact</h2>
          <p>
            Email{' '}
            <a href="mailto:support@hellomorrow.app">support@hellomorrow.app</a>{' '}
            with questions about these terms. The{' '}
            <a href="/privacy">privacy policy</a> explains how Morrow handles
            information.
          </p>
        </section>
      </main>

      <footer className="site-footer shell">
        <span>© 2026 Morrow</span>
        <div className="footer-links">
          <a href="/privacy">Privacy</a>
          <a href="/support">Support</a>
          <a href="/">Back to Morrow</a>
        </div>
      </footer>
    </div>
  );
}
