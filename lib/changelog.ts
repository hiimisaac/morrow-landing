// Newest first. A preview's date is the last edit, not an App Store release.
type Release = {
  version: string;
  date: string;
  preview?: boolean;
  notes: { title: string; description: string }[];
};

export const releases: Release[] = [
  {
    version: '2.1.0',
    date: '2026-12-18',
    preview: true,
    notes: [
      {
        title: 'Hourly Temperature',
        description:
          'Compare air temperature (solid) and feels-like temperature (dashed) on the hourly chart. Drag to read both values or hear them with VoiceOver.',
      },
      {
        title: 'Dual Temperature Units',
        description:
          'Display Fahrenheit and Celsius together on the Temperature Lens. Go to Settings → Units → Show °F and °C. Off by default.',
      },
      {
        title: 'Highs and Lows',
        description:
          'Arrows mark today’s high and low. Hourly charts label the highest and lowest values for temperature, steady wind and pressure.',
      },
      {
        title: 'Personal Lens Setup',
        description:
          'In My Day, select an activity, set your hours and weather limits, then preview the week before saving. Preview additional Lenses for free.',
      },
      {
        title: 'Temperature Watches',
        description:
          'Set independent limits and lead times for Low temperature, Feels like (cold) and Feels like (heat). Go to Watches → Add Watch → Temperature. Requires Morrow Plus.',
      },
      {
        title: 'Forecast Refresh',
        description:
          'Refreshing the forecast now preserves the selected Lens, day and hour. Fixed layout shifts when the temperature changes.',
      },
      {
        title: 'Lens Preview',
        description:
          'Fixed an issue that moved the charts and Save button when switching days.',
      },
      {
        title: 'My Location Widgets',
        description:
          'Saved forecasts now show the last verified city. If the city is unknown, the widget displays “Saved forecast.”',
      },
    ],
  },
  {
    version: '2.0.1',
    date: '2026-12-15',
    notes: [
      {
        title: 'Home Screen Widgets',
        description:
          'Small and medium widgets now show up to 24 hours of saved weather when a location update is delayed. The widget shows “Last location” and the saved time.',
      },
      {
        title: 'Dark App Icon',
        description:
          'The Dark icon now features an orange sun on black. The default icon is unchanged.',
      },
    ],
  },
  {
    version: '2.0.0',
    date: '2026-12-14',
    notes: [
      {
        title: 'Forecast Lenses',
        description:
          'Switch between Temperature, Rain, Wind, Sun, UV and Pressure. Drag through 24 hours or select a day in the 10-day forecast to view its hours.',
      },
      {
        title: 'Wind and Precipitation',
        description:
          'Wind shows gusts and steady wind on one chart. The Rain Lens changes to Snow, Sleet or Mix based on the forecast.',
      },
      {
        title: 'My Day',
        description:
          'Set a preferred time, duration and weather limits to find openings over the next seven days. Your first personal Lens is free.',
      },
      {
        title: 'Morrow Plus',
        description:
          'Save additional personal Lenses, add a Lens to the Home Screen or Lock Screen and create Watches.',
      },
      {
        title: 'Watches',
        description:
          'Get notified when conditions cross a threshold or a forecast changes your plans. Choose a specific start time or a flexible schedule. Delivery depends on iOS background updates.',
      },
      {
        title: 'Landscape and iPad',
        description:
          'In landscape, tap a tile on iPhone to switch Lenses. Wide iPad windows display hourly and daily charts together.',
      },
      {
        title: 'Places and Units',
        description:
          'Tap the place name to switch cities. Select temperature, wind and precipitation units independently in Settings.',
      },
      {
        title: 'Weather Data',
        description:
          'Morrow now uses Apple Weather. Saved places, temperature units and appearance carry over from 1.0.',
      },
    ],
  },
  {
    version: '1.0.0',
    date: '2026-09-18',
    notes: [
      {
        title: 'iPhone and iPad',
        description:
          'View current conditions, feels-like temperature and daily highs and lows. No account required.',
      },
      {
        title: 'Hourly and Daily Forecasts',
        description:
          'Explore 24 hours of temperature and 12 hours of precipitation. Expand a day in the 5-day or 10-day forecast for gusts, UV and daylight.',
      },
      {
        title: 'Saved Places',
        description:
          'Search for cities without sharing your location. View the last saved forecast for each city offline.',
      },
      {
        title: 'Appearance',
        description:
          'Choose System, Light, Dark or Sunset. Sunset follows sunrise and sunset in the selected city.',
      },
      {
        title: 'Home Screen Widgets',
        description:
          'Add a small or medium widget to view the latest saved forecast and update time.',
      },
      {
        title: 'Weather Alerts',
        description:
          'View National Weather Service alerts in the app for locations in the United States.',
      },
    ],
  },
];
