/* oxlint-disable next/no-img-element -- The local brand mark has explicit dimensions. */
import type { Metadata } from 'next';
import { ArrowLeft, ArrowUp, Link2 } from 'lucide-react';
import { releases } from '@/lib/changelog';
import './changelog.css';

export const metadata: Metadata = {
  title: 'Changelog — Morrow',
  alternates: { canonical: 'https://changelog.hellomorrow.app/' },
  description:
    'What changed in Morrow for iPhone and iPad, with release dates, fixes and notes from development.',
};

const home = 'https://hellomorrow.app';
const displayDate = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

export default function ChangelogPage() {
  return (
    <div className="morrow-site changelog" id="top">
      <a className="skip-link" href="#releases">
        Skip to releases
      </a>
      <header className="log-header">
        <div className="site-header shell">
          <a href={home} className="wordmark" aria-label="Morrow home">
            <img src="/morrow.png" width="34" height="34" alt="" />
            Morrow
          </a>
          <a href={home} className="privacy-back">
            <ArrowLeft size={16} aria-hidden="true" /> Back to Morrow
          </a>
        </div>
        <div className="log-intro shell">
          <div className="log-sky" aria-hidden="true">
            <div className="disc" />
            <div className="clouds" />
          </div>
          <h1>Changelog</h1>
          <nav aria-label="Jump to a version">
            {releases.map(({ version, preview }) => (
              <a key={version} href={'#v' + version}>
                {version}
                {preview && <span>Preview</span>}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="shell" id="releases">
        {releases.map(
          ({
            version,
            date,
            preview,
            title,
            intro,
            sections,
            developerNote,
          }) => (
            <article
              key={version}
              id={'v' + version}
              aria-labelledby={'title-' + version}
            >
              <div className="log-meta">
                <a
                  className="log-version"
                  href={'#v' + version}
                  aria-label={'Link to version ' + version}
                >
                  {version}
                  <Link2 size={20} aria-hidden="true" />
                </a>
                <div>
                  {preview && <strong>In testing</strong>}
                  <time dateTime={date}>
                    {preview && 'Updated '}
                    {displayDate.format(new Date(date))}
                  </time>
                </div>
              </div>
              <div className="log-copy">
                <h2 id={'title-' + version}>
                  <span className="sr-only">{version} </span>
                  {title}
                </h2>
                <p>{intro}</p>
                {sections.map(({ heading, changes }) => (
                  <div className="log-section" key={heading ?? version}>
                    {heading && <h3>{heading}</h3>}
                    <ul>
                      {changes.map((change) => (
                        <li key={change}>{change}</li>
                      ))}
                    </ul>
                  </div>
                ))}
                <aside>
                  <h3>Under the hood</h3>
                  <p>{developerNote}</p>
                </aside>
              </div>
            </article>
          ),
        )}
      </main>
      <footer className="site-footer shell">
        <a className="privacy-back" href="#top">
          Back to top <ArrowUp size={16} aria-hidden="true" />
        </a>
        <div className="footer-links">
          <a href={home + '/support'}>Support</a>
          <a href={home + '/privacy'}>Privacy</a>
          <a href={home + '/terms'}>Terms</a>
        </div>
      </footer>
    </div>
  );
}
