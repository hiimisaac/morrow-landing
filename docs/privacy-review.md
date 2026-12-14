# Privacy review for Morrow 2.0

The [website policy](../app/privacy/page.tsx) covers the SwiftUI release for iPhone and iPad. Keep the published version in sync with the distributed build. Keep an accurate historical disclosure for anyone still on 1.0.

## Implementation reviewed

- The site uses a local illustrative forecast, screenshots, fonts and artwork. There is no forecast API client, browser location request, analytics SDK, advertising cookie or email-collection endpoint in the landing page. Cloudflare still serves requests. Recheck the production HTML and configured Cloudflare features before publication.
- The iOS app uses Apple location and map services for optional device location, place search, names and time zones. It requests forecasts and available alerts from Apple Weather using coordinates. Precise location can depend on user settings.
- The app and widgets use local storage for forecasts, places, preferences and feature state. Background refresh can use saved coordinates. Watch reminders are local notifications subject to iOS scheduling and forecast freshness.
- Apple processes subscriptions through the App Store. Users control whether to send the feedback draft with device and app information. Review the SwiftUI sources under `apple/Morrow` and the shared widget and subscription code whenever these behaviors change.

## Operator checks before publication

- Confirm the named provider, service providers, countries of processing, retention, backups, support mail handling, privacy rights and regional disclosures. Verify receipt at both privacy@hellomorrow.app and support@hellomorrow.app. No test messages were sent by this change.
- Check for outstanding records or services from earlier releases and handle retention and deletion requests for those users separately. Preserve the prior policy version for reference.
- Verify the [Apple privacy notice](https://www.apple.com/legal/privacy/) and [Cloudflare privacy notice](https://www.cloudflare.com/privacypolicy/) links. Compare the actual release build, App Store privacy label and deployed website. Confirm the final support, terms and privacy URLs on the production domain.
