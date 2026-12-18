# Privacy review for Morrow

The [website policy](../app/privacy/page.tsx) covers iPhone and iPad 1.0.0, 2.0 and 2.1, and Android 2.1. Keep the published version in sync with each distributed build.

## Implementation reviewed

- The site uses a local illustrative forecast, screenshots, fonts and artwork. There is no forecast API client, browser location request, analytics SDK, advertising cookie or email-collection endpoint in the landing page. Cloudflare still serves requests. Recheck the production HTML and configured Cloudflare features before publication.
- The iOS app uses Apple location and map services for optional device location, place search, names and time zones. It requests forecasts and available alerts from Apple Weather using coordinates. Precise location can depend on user settings.
- The app and widgets use local storage for forecasts, places, preferences and feature state. Background refresh can use saved coordinates. Watch reminders are local notifications subject to iOS scheduling and forecast freshness.
- Apple processes subscriptions through the App Store. Users control whether to send the feedback draft with device and app information. Review the SwiftUI sources under `apple/Morrow` and the shared widget and subscription code whenever these behaviors change.

## Android 2.1 (101)

Checked the release manifest and native sources at `858118b`. The Settings and Plus screens use `https://hellomorrow.app/privacy` and `https://hellomorrow.app/terms`.

- `AppModel.kt` and `MainActivity.kt` request approximate location in the foreground. A city lookup may pass the fix to the device’s [geocoding service](https://developer.android.com/reference/android/location/Geocoder). This lookup is separate from weather coordinate rounding.
- `PlacesTab.kt` and `PlaceSearch.kt` send queries to Open-Meteo after a pause, starting at two characters. `WeatherSource.kt` sends coordinates rounded to two decimals to Open-Meteo and, where applicable, the National Weather Service. Requests include the app version.
- `MorrowWidget.kt` and `WatchDelivery.kt` support background weather refresh using stored coordinates and local notifications. `WatchJournal.kt` filters plan changes to seven days. The app opts out of cloud backup. Removing a widget or disabling notifications alone does not erase app data.
- `PlaySubscriptions.kt` checks offers and purchases with Google Play and uses tokens to acknowledge purchases. The app saves a confirmation timestamp. `SubscriptionSync.kt` rechecks pending and active purchases in the background. `SettingsTab.kt` prepares an editable email with app version, model and Android version.
- Google Play Billing 9.2.1 can queue billing results and error details for Google’s logging service. Its transport can include app version, device model and network type. Release tests saw successful log requests on Android 13 and 17, including before any Plus interaction on Android 13. The tests did not inspect request bodies. Review diagnostic collection, sharing and retention in the Play Data safety form even for free users.

## Operator checks before publication

- Confirm the [Open-Meteo terms](https://open-meteo.com/en/terms) for forecast and geocoding access before monetization or public release. Build 101 calls the public endpoints. A user's Plus subscription is separate from the developer’s API plan. On the paid API, Open-Meteo logs IP addresses and URLs against the developer subscription. It retains aggregate counts after deleting individual logs at 90 days. Update the policy if the endpoints, routing or service agreement change.
- Review the signed Android build and Google Play Billing SDK against [User Data](https://support.google.com/googleplay/android-developer/answer/10144311) and [Data safety](https://support.google.com/googleplay/android-developer/answer/10787469). Check location, search text, purchases, diagnostics, device information, support and retention. Compare the resulting Play form with the policy. Confirm any older Android beta still in circulation separately.
- Verify [Google’s privacy policy](https://policies.google.com/privacy), [Google Play terms](https://play.google.com/about/play-terms/), [cancellation](https://support.google.com/googleplay/answer/7018481) and [refund](https://support.google.com/googleplay/answer/2479637) links. Confirm prices, trial availability, restore and cancellation on the actual store account. Android copy does not assume Apple’s prices or trial eligibility.
- Confirm the named provider, service providers, countries of processing, retention, backups, support mail handling, privacy rights and regional disclosures. Verify receipt at both privacy@hellomorrow.app and support@hellomorrow.app. No test messages were sent by this change.
- Check for outstanding records or services from earlier releases and handle retention and deletion requests for those users separately. Preserve the prior policy version for reference.
- Verify the [Apple privacy notice](https://www.apple.com/legal/privacy/) and [Cloudflare privacy notice](https://www.cloudflare.com/privacypolicy/) links. Compare the actual release build, App Store privacy label and deployed website. Confirm the final support, terms and privacy URLs on the production domain.
