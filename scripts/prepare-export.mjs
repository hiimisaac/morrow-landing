// Keep the 1.0 capture source in git. The production site only serves 2.0.
import { rm } from 'node:fs/promises';

const output = new URL('../dist/client/', import.meta.url);
const legacy = [
  'app-demo/',
  'screenshots/current-dark.webp',
  'screenshots/current-light.webp',
  'screenshots/daily-light.webp',
  'screenshots/hourly-light.webp',
  'screenshots/places-light.webp',
];

for (const file of legacy) {
  await rm(new URL(file, output), { force: true, recursive: true });
}
