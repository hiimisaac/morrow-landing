# Morrow 2.0 screenshots

Captured on December 14, 2026 in iOS Simulator from the SwiftUI app under `apple/` with sample weather for Greenville. The views include native status bars, navigation and weather artwork. The website adds the device frame.

- `forecast.webp` and `night.webp` show the hourly temperature forecast in daylight and after dark.
- `rain.webp` shows the Rain Lens.
- `days.webp` shows daily highs and lows.
- `my-day.webp` shows a personal lens for an evening walk.
- `watches.webp` shows a local low-temperature Watch.

To refresh, capture each screen with the app's sample data. Verify the selected place, state and units, then export at 792 pixels wide while preserving aspect ratio.

```sh
cwebp -resize 792 0 -q 89 forecast.png -o public/screenshots/forecast.webp
```

Check the matching alternative text in `components/product-screen.tsx`. The original 1.0 images in this directory are excluded from the production export.
