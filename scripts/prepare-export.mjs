// Keep the 1.0 capture source in git. The production site only serves 2.0.
import { cp, mkdir, rm } from 'node:fs/promises';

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

// The changelog host serves the same release notes at /, without replacing
// the main site's index or requiring a runtime redirect.
const changelog = new URL('../dist/changelog/', import.meta.url);
await rm(changelog, { recursive: true, force: true });
await mkdir(changelog);
for (const asset of [
  '_headers',
  '_next',
  '404.html',
  'fonts',
  'licenses',
  'morrow.png',
  'sky',
  'changelog.html',
  'changelog.rsc',
]) {
  const target = asset.replace(/^changelog\./, 'index.');
  await cp(new URL(asset, output), new URL(target, changelog), {
    recursive: true,
  });
}
