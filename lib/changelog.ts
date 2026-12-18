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
    title: 'When 40°F feels like 28°F',
    intro:
      'The Wind Lens shows gusts and steady wind on one graph. We borrowed that idea for Temperature. Now you can spot the mornings when a walk at 9 AM might feel colder than one at 8, even as the air warms up.',
    sections: [
      {
        heading: 'Two temperatures on the hourly chart',
        changes: [
          'The solid line tracks air temperature. The dashed line tracks what it feels like. They share a scale, so the gap between them tells you how far apart the readings are.',
          'Drag to an hour to read both values. When they’re far enough apart, a ring marks the feels-like reading. When they meet, you’ll see a single dot. VoiceOver reads both temperatures.',
          'If an hour has no feels-like reading, the dashed line breaks there. A single reading between two gaps gets a dot of its own. You can still follow the air temperature through that stretch.',
          'The high and low labels follow the air temperature, even if the dashed line dips lower. The 10-day chart still shows daily highs and lows. Open a day to compare its hours.',
        ],
      },
      {
        heading: 'Fahrenheit, Celsius or both',
        changes: [
          'In Settings under Units, turn on “Show °F and °C” to put a smaller conversion beside the big temperature. It’s a free setting, off by default to keep the main screen clean.',
          'Both units follow you from Now to a selected hour or a day’s high. Chart labels and Home Screen widgets keep your preferred unit.',
          'We round each unit separately. For example, −19.4°C displays as −19°C and −3°F. Converting the rounded −19°C would put the Fahrenheit reading a degree off at −2°F.',
        ],
      },
      {
        heading: 'Try a personal Lens before saving it',
        changes: [
          'Open My Day and choose Evening walk, Morning ride, Golden hour, Golf or Start from scratch. If you already have a Lens, tap + to try another.',
          'First, tell Morrow when you can go and how long you need. Then set limits for rain or snow, gusts and visibility. As you adjust them, you can see the suggested start time and how many days fit.',
          'When no day fits, Morrow suggests changing your hours or limits. When the forecast is incomplete, it says “No confirmed match yet” and explains which information is missing.',
          'Tap “Preview my lens” to explore all seven days. You can go back and change a limit, or cancel and leave your saved Lens selected. Your first save is free. You can preview another Lens before deciding whether to save it with Plus.',
        ],
      },
      {
        heading: 'Three Temperature Watches in one editor',
        changes: [
          'With Morrow Plus, tap the bell in Temperature or choose Temperature from Add Watch. Low temperature, Feels like (cold) and Feels like (heat) each have their own switch, limit and lead time.',
          'Say you set both cold limits to 32°F. If the air stays at 40°F while the feels-like forecast drops to 28°F, only the feels-like Watch can alert you. The notification tells you which limit it crossed.',
          'You can ask for three hours’ notice for cold and six for heat. Tap “Save Watches” once to keep both. Turning one off leaves the other rules alone.',
        ],
      },
      {
        heading: 'Forecast and widget fixes',
        changes: [
          'We caught a 43-point jump during a weather refresh. The screen went from Wind on day four back to Temperature at Now. The chart now stays put and keeps your Lens, day and hour.',
          'The time, conditions and chart stay put when the big number rolls from 99°F to 100°F or loses a minus sign. We checked both transitions with the second unit on and off.',
          'Arrows now mark today’s high and low under the current temperature. VoiceOver reads each one by name.',
          'The hourly charts now mark the high and low for air temperature, steady wind and pressure. The labels stay in place as you drag. If the two values round to the same number, you get one label.',
          'The small and medium My Location widgets now keep the city that goes with the saved weather. If we can’t verify the city, the widget says “Saved forecast.”',
        ],
      },
    ],
    developerNote:
      'Our layout test for the Golf preview uses three tee times. Saturday at 9 AM was too windy, so Morrow suggested Sunday at 8 AM. Tapping Sunday made the suggestion disappear and pulled the week up. Monday at 10 AM gave the clock an extra digit. We fixed both shifts and now check that “Save this lens” stays on the same pixel through all three days.',
  },
  {
    version: '2.0.1',
    date: '2026-12-15',
    title: 'The widget that gave up after an hour',
    intro:
      'If you opened Morrow at 7 AM, the widget could ask you to open it again at 8 AM. In many cases, it had the rest of the day’s forecast sitting right there.',
    sections: [
      {
        heading: 'Saved weather on the Home Screen',
        changes: [
          'The free small and medium widgets now keep stepping through the forecast when a My Location update runs late. At 10 AM, you can see the 10 AM forecast with a 7 AM saved time.',
          'After an hour without a fresh location, the widget switches to “Last location.” If you picked a saved city instead, you’ll still see its name.',
          'If the saved forecast skips an hour, the widget asks you to open Morrow. It can pick up again at the next available hour. Saved weather lasts up to 24 hours from download.',
          'The fix works with the widgets already on your Home Screen. It requires no new permissions and leaves the personal Lens widget unchanged.',
        ],
      },
      {
        heading: 'Dark app icon',
        changes: [
          'The Dark icon puts Morrow’s orange sun on black. Default keeps the original sunrise on ivory. Choose Auto on your Home Screen to switch with the rest of your icons.',
        ],
      },
    ],
    developerNote:
      'There are two clocks here. One records when your phone last confirmed where you were. The other records when Morrow downloaded the weather. Fresh weather for a place you left an hour ago can’t tell us whether you’re still there. Reopening Morrow offline can’t make yesterday’s forecast any younger, either.',
  },
  {
    version: '2.0.0',
    date: '2026-12-14',
    title: 'Six Lenses and a week to plan',
    intro:
      'In 1.0 you scrolled down the forecast to find wind, rain and daylight. In 2.0 they each get a turn as the big number. We rebuilt Morrow for iPhone and iPad in SwiftUI and switched to Apple Weather through WeatherKit.',
    sections: [
      {
        heading: 'A forecast you can explore by touch',
        changes: [
          'Pick Temperature, Rain, Wind, Sun, UV or Pressure. Slide across the next 24 hours, or choose a day in the 10-day outlook to open its available hours. VoiceOver lets you step through one hour or day at a time.',
          'Hourly Rain leads with the chance of precipitation, with the amount and humidity underneath. Switch to 10 days and the big number shows the expected daily total. In wintry weather, the Lens changes to Snow, Sleet or Mix.',
          'Wind plots gusts alongside steady wind. Drag to see the direction at that hour. The daily view calls out the peak gust when it’s available.',
          'Sun counts down to sunrise or sunset and marks golden hour. UV pairs the index with a plain-language rating and cloud cover. Pressure shows which way it’s heading over the next three hours.',
        ],
      },
      {
        heading: 'Small screens, wide screens and saved places',
        changes: [
          'Turn an iPhone sideways and the charts give way to five labeled tiles. Tap one to swap it with the big reading. In a wide iPad window, tap a day in the lower chart to see its hours above.',
          'Tap the place name to switch between saved cities. If you’ve saved two places with the same name, the menu includes their regions when available.',
          'An active weather alert opens from the forecast. Look for the link to the full notice, along with the issuing agency and affected area when available.',
          'The small and medium widgets picked up the new sky, too. On a dark Home Screen you can still see the sun over a city where it’s daytime.',
        ],
      },
      {
        heading: 'My Day',
        changes: [
          'Create a personal Lens for a walk, ride or any other plan. Set your earliest start, preferred time, finish time and duration. Compare seven days and see which weather limit got in the way.',
          'If you need three hours for golf and set a 10 mph gust limit, a 13 mph gust in the final hour can rule out that tee time. A gust of exactly 10 mph still fits.',
          'For photos, choose morning or evening golden hour. The estimate covers the 40 minutes after sunrise or before sunset at the place you’re viewing. You can also tell Morrow you prefer clear skies, scattered clouds or soft overcast light.',
        ],
      },
      {
        heading: 'Watches and Morrow Plus',
        changes: [
          'The forecast, saved places, standard widgets and your first personal Lens are free. Morrow Plus adds more saved Lenses, a personal Lens widget for the Home Screen and Lock Screen, and Watches.',
          'Already booked? Set a Watch for the exact start. A two-hour round at 9 AM ends just as the 11 AM gusts arrive. A 9:15 AM tee time keeps you out until 11:15, so those same gusts matter.',
          'If you’re flexible, watch for a time to open up on Saturday, for the last opening to disappear or for the best day of the week to change.',
          'For a fixed start, you can choose advance notice from 30 minutes to 48 hours. “The evening before” means 6 PM at the place you’re watching.',
          'Watches can also follow individual weather conditions. They use forecasts saved on your device. Background updates and notification delivery depend on iOS, so an alert can arrive late or be missed.',
        ],
      },
      {
        heading: 'Coming from 1.0',
        changes: [
          'Morrow brings over your saved places, selected place, temperature unit and appearance. If you used Sunset, look for Sky. It follows daylight in the selected city.',
          'You can now mix units. Keep temperature in Celsius, read wind in knots and measure rain in inches. Changing units keeps your saved gust limit intact.',
        ],
      },
    ],
    developerNote:
      'Our tests for My Day include a Sunday when 1 AM happens twice. When the clocks go back, the forecast labels them separately and either can be a valid start. In spring, a two-hour outing that starts at 1 AM can finish at 4 AM. Both cases follow the clock in the forecast city, even if you’re planning from another time zone.',
  },
  {
    version: '1.0.0',
    date: '2026-09-18',
    title: 'The first Morrow',
    intro:
      'Morrow launched as a free weather app for iPhone and iPad. There were no ads and no account to create. As you scrolled, the temperature and weather artwork tucked into the city button. You could still see the current conditions at the bottom of the forecast.',
    sections: [
      {
        heading: 'The forecast at launch',
        changes: [
          'The 24-hour curve marked sunrise and sunset. Dragging across it showed the local time and temperature. Crossing midnight changed the date, and lifting your finger brought back the overview. VoiceOver could move through the hours one at a time.',
          'Precipitation compared the chance of rain with the amount expected each hour for the next 12 hours. A dash meant the amount was missing. Zero meant the forecast called for none.',
          'The five-day and ten-day views drew every day’s high and low on a shared scale. Expanding a day revealed rain chances, gusts, UV, sunrise and sunset.',
          'In the US, you could open a National Weather Service alert to read the affected area, when it ended and what the agency advised.',
        ],
      },
      {
        heading: 'Places and offline weather',
        changes: [
          'You could search for a city without sharing your location and swipe between saved places. The city picker showed current conditions, temperature, high and low for saved places, so you could check another city without switching the Home Screen widget.',
          'A short swipe revealed Delete. A full swipe removed the city. Undo worked more than once, so if you removed Rome and Paris, two taps brought them back in their original order.',
          'Each place kept a dated forecast. If you asked for ten days offline and only six were saved, Morrow kept those six on screen with the message “Only 6 days are available.”',
        ],
      },
      {
        heading: 'Light, units and widgets',
        changes: [
          'System, Light, Dark and Sunset were the four appearance options. Sunset followed the local sunrise and sunset. Light moved across the page through the day, softened under clouds and spread out in fog.',
          'Choosing Celsius also set wind speed to km/h and rain to millimeters. Fahrenheit paired them with mph and inches. Independent units came later in 2.0.',
          'Small and medium Home Screen widgets showed the latest saved forecast. You could see when the weather was last updated.',
        ],
      },
    ],
    developerNote:
      'The first Morrow used Flutter, native iOS controls and WidgetKit, with forecasts and air quality from Open-Meteo. One of our tests deliberately gave Paris a slow connection. We opened Paris, switched to Rome and let Paris finish loading last. Rome had to stay on screen with Rome’s weather.',
  },
];
