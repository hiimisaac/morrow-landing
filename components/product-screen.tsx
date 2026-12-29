'use client';

/* oxlint-disable next/no-img-element -- Local simulator captures served by the static export. */

import { useState } from 'react';
import { CloudSun, Droplet, SunDim, Bell, CalendarDays } from 'lucide-react';

const screens = [
  {
    label: 'Today',
    icon: CloudSun,
    image: 'forecast',
    alt: 'The Forecast tab with a temperature reading, six Lenses and the hourly chart.',
    text: 'Slide through the hours ahead to see when it warms up or cools down. Switch between saved places without sharing your location.',
  },
  {
    label: 'Lenses',
    icon: Droplet,
    image: 'rain',
    alt: 'The Rain Lens with the hourly chance of precipitation.',
    text: 'Choose temperature, rain, wind, sun, UV or pressure. Try the Rain Lens to see when the showers should pass.',
  },
  {
    label: '10 days',
    icon: CalendarDays,
    image: 'days',
    alt: 'The 10-day view compares highs and lows for each day.',
    text: 'Planning a weekend away? Compare daily highs and lows, then tap a day for a closer look.',
  },
  {
    label: 'My Day',
    icon: SunDim,
    image: 'my-day',
    alt: 'My Day compares the week with a saved personal lens.',
    text: 'This screenshot is from Morrow 2.1. Set a time for your walk and choose how much rain and wind you’re comfortable with. My Day finds your best window, and your first personal lens is free. Starting with Morrow 2.3, you need Plus to save new Custom Lenses.',
  },
  {
    label: 'Watches',
    icon: Bell,
    image: 'watches',
    alt: 'A Watch for temperatures of 32 degrees Fahrenheit or colder.',
    text: 'With Plus, set a Watch for a change in the forecast, like a dip below freezing. These local alerts rely on forecast updates and can be late or missed.',
  },
];

export function ProductScreen({ night }: { night: boolean }) {
  const [index, setIndex] = useState(0);
  const active = screens[index];
  const image = night && active.image === 'forecast' ? 'night' : active.image;

  return (
    <section className="app-preview shell" id="app" aria-labelledby="app-title">
      <div className="preview-content">
        <h2 id="app-title">See what fits your day.</h2>
        <fieldset className="screen-picker" aria-label="App previews">
          {screens.map(({ label, icon: Icon }, position) => (
            <button
              type="button"
              key={label}
              aria-pressed={position === index}
              aria-controls="preview-copy preview-image"
              onClick={() => setIndex(position)}
            >
              <Icon size={24} strokeWidth={1.65} aria-hidden="true" />
              {label}
            </button>
          ))}
        </fieldset>
        <p aria-live="polite" id="preview-copy">
          {active.text}
        </p>
      </div>
      <figure className="demo">
        <div className="phone" id="preview-image">
          <img
            key={image}
            className="capture"
            src={'/screenshots/' + image + '.webp'}
            width="792"
            height="1721"
            alt={active.alt}
            loading="lazy"
          />
        </div>
        <figcaption>Morrow on iPhone with sample weather</figcaption>
      </figure>
    </section>
  );
}
