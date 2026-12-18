// Newest first. A preview's date is the last edit, not an App Store release.
type Release = {
  version: string;
  date: string;
  preview?: boolean;
  title: string;
  intro: string;
  sections: { heading?: string; changes: string[] }[];
  developerNote: string;
};

export const releases: Release[] = [
  {
    version: '2.1.0',
    date: '2026-12-18',
    preview: true,
    title: 'When 40° feels like 30°',
    intro:
      'We borrowed an idea from the Wind Lens. You can already see gusts and steady wind on one graph. Now you can see when the air temperature and what it feels like start to drift apart.',
    sections: [
      {
        heading: 'Temperature',
        changes: [
          'On the hourly chart, the solid line shows air temperature. The dashed line shows what it feels like. Drag to any hour to read both values, or hear them with VoiceOver. The 10-day view still shows daily highs and lows.',
          'The hourly chart labels the warmest and coldest points while the big number follows your finger. Up and down arrows mark today’s high and low below the current temperature.',
          'Want both units? Turn on “Show °F and °C” in Settings under Units. Your preferred unit stays large, with the conversion beside it. The switch is off by default and only affects the Temperature Lens.',
        ],
      },
      {
        heading: 'My Day and Watches',
        changes: [
          'My Day walks you through creating a personal Lens. Choose Evening walk, Morning ride, Golden hour or Golf, or start from scratch. Pick a time, set your weather limits and preview the week before saving.',
          'Your first saved Lens is free. You can preview another one before deciding whether to save it with Morrow Plus.',
          'With Plus, open Temperature Watches to set three rules in one place. Low temperature uses the air temperature. The new cold and heat Watches use “feels like.” Each rule has its own switch, threshold and lead time.',
        ],
      },
      {
        heading: 'Fixes',
        changes: [
          'A refresh could take you from Wind on day four back to the current temperature. The chart now stays put and keeps the Lens, day and hour you picked.',
          'In the Golf preview, a windy Saturday might suggest a calmer Sunday. Tapping Sunday used to move the whole week up as the suggestion disappeared. The day picker, charts and Save button now stay in place.',
          'The My Location widget keeps the city that goes with the saved forecast. If we can’t confirm the name, you’ll see “Saved forecast” instead of an older city.',
        ],
      },
    ],
    developerNote:
      'Both temperature lines share one scale, but only air temperature sets the high and low labels. If an hour is missing a feels-like reading, we break the dashed line there. Drawing through the gap would imply a reading we never received.',
  },
  {
    version: '2.0.1',
    date: '2026-12-15',
    title: 'The widget that gave up after an hour',
    intro:
      'An hour after the last weather update, the My Location widget could ask you to open Morrow again. It often had the rest of the day’s forecast sitting right there.',
    sections: [
      {
        changes: [
          'Small and medium Home Screen widgets now keep stepping through saved forecast hours when a location refresh runs late. “Last location” and the saved time tell you what you’re looking at.',
          'If you use Dark icons on your Home Screen, Morrow now shows an orange sun on black. The original light icon stays the same.',
        ],
      },
    ],
    developerNote:
      'The location fix and the weather forecast have separate timestamps. We stop treating a location as current after an hour, but we can still show the forecast for that place for up to 24 hours after downloading it. If the forecast is missing an hour, the widget asks you to open Morrow instead of repeating an old reading.',
  },
  {
    version: '2.0.0',
    date: '2026-12-14',
    title: 'Six Lenses and a week to plan',
    intro:
      'A dry start isn’t much help if it pours halfway through your ride. We built My Day to check the whole stretch of time you need.',
    sections: [
      {
        heading: 'Forecast',
        changes: [
          'Switch between Temperature, Rain, Wind, Sun, UV and Pressure. Scrub through the next 24 hours or open a day in the 10-day outlook. Wind shows gusts alongside steady wind.',
          'Mix your own units. You can read temperature in Celsius, wind in knots and rain in inches.',
          'Upgrading from 1.0 brings over your saved places, selected place, temperature unit and appearance. If you used Sunset, look for Sky. It follows the daylight.',
        ],
      },
      {
        heading: 'My Day',
        changes: [
          'Create a personal Lens with your preferred hours, duration and weather limits. Compare the next seven days and see which limit ruled out a particular time.',
          'Say you need three hours for golf and set a gust limit of 10 mph. A gust of exactly 10 mph is fine. A 13 mph gust in the final hour rules out that tee time.',
          'Plan around sunrise or sunset. For photography, the Golden hour estimate covers the 40 minutes after sunrise or before sunset.',
        ],
      },
      {
        heading: 'Morrow Plus',
        changes: [
          'Your first personal Lens, saved places, forecasts and standard widgets are free. Optional Morrow Plus adds more personal Lenses, personal Lens widgets for the Home Screen and Lock Screen, and Watches.',
          'Watches can follow a weather threshold or a plan, right down to a specific date and time. They use forecasts saved on your device. Background updates and notification delivery depend on iOS.',
        ],
      },
    ],
    developerNote:
      'We rebuilt the iPhone and iPad app in SwiftUI and switched to Apple Weather through WeatherKit. My Day uses the forecast location’s calendar. A Watch set for “the evening before” means 6 pm there, even if the clocks change overnight.',
  },
  {
    version: '1.0.0',
    date: '2026-09-18',
    title: 'The first Morrow',
    intro:
      'Morrow launched on iPhone and iPad, free and without ads or an account. As you scrolled down, the temperature and weather artwork tucked into the city button so you could still see the current conditions.',
    sections: [
      {
        changes: [
          'Drag across 24 hours of temperatures, highs, lows, sunrise and sunset. Open the rain forecast for 12 hours of precipitation chances and amounts.',
          'Compare five or ten days at a glance. Expand a day for a closer look at wind, gusts, UV and daylight.',
          'Find a city without sharing your location, swipe between saved places and undo an accidental deletion. Each place keeps its own dated forecast for offline use.',
          'Choose System, Light, Dark or Sunset. Sunset follows sunrise and sunset in the city you’re viewing.',
          'Add a small or medium Home Screen widget. In the US, read National Weather Service alerts inside Morrow.',
        ],
      },
    ],
    developerNote:
      'The first version used Flutter, native iOS controls and WidgetKit. Open-Meteo supplied forecasts and air quality. To show the peak chance of precipitation over the next 24 hours, we required 24 consecutive hours of fresh data. Even one missing hour could hide the peak.',
  },
];
