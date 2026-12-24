# Customer app – new store build (1.2.0) and over-the-air updates

This guide is for releasing **CargoOne Customer 1.2.0** and, after that, sending small fixes straight to customers' phones without a store review.

Never type a token or password into a chat, an email or any file in this project. Tokens are only ever typed into **your own** Mac Terminal.

---

## A. Build the new iPhone app on your Mac (version 1.2.0, build 115)

Same steps as before ("Build & run — iOS Customer" in `mobile/README.md`), plus the bitcode step.

1. Open Terminal and get the latest code from GitHub.
2. Install packages (this also installs the new `expo-updates` package):
   ```bash
   cd mobile
   yarn install
   ```
3. Set the Mapbox download token **in this Terminal window only** (paste your own token after the `=`):
   ```bash
   export MAPBOX_DOWNLOADS_TOKEN=your-own-token
   ```
4. Create the iPhone project:
   ```bash
   cd apps/customer
   npx expo prebuild
   ```
   Use plain `npx expo prebuild`, not `--clean`.
5. Apply the bitcode fix and install pods:
   ```bash
   cd ../..
   node scripts/apply-ios-bitcode-strip.js customer
   cd apps/customer/ios && pod install && cd ..
   ```
   You should see `[CargoOne] stripped bitcode:` lines.
6. Open Xcode:
   ```bash
   open ios/CargoOneCustomer.xcworkspace
   ```
7. In Xcode, check **Signing & Capabilities** (your team) and that the version shows **1.2.0** and build **115**.
8. Choose **Any iOS Device**, then **Product → Archive**.
9. When the archive finishes, click **Distribute App → App Store Connect → Upload**.
10. In App Store Connect, create version **1.2.0**, pick build **115**, and **Submit for Review**.

## B. Build the Android app (version 1.2.0, versionCode 111)

Same way as the last Android release (EAS Build, `production` profile):

```bash
cd mobile/apps/customer
npx eas-cli build --platform android --profile production
```

- The production profile has "auto increment" switched on, so EAS may raise the versionCode by one (for example to 112) when it builds. That's fine: Google Play only needs it to be higher than the last upload. If `app.json` changes, save it to GitHub afterwards.
- When the build finishes, download the `.aab` file from the Expo dashboard.
- In Google Play Console, create a new release, upload the `.aab`, and **submit for review**.

## C. After 1.2.0 is live in both stores: sending a small fix over the air

Only phones running **1.2.0** (or later builds with the same version) receive these updates.

1. Log in to your own Expo account (only needed once on your Mac):
   ```bash
   cd mobile/apps/customer
   npx eas-cli login
   ```
2. Send the update:
   ```bash
   npx eas-cli update --channel production --message "short description of the fix"
   ```
3. Check it: open **expo.dev → cargo-one-uk → cargo-one-customer → Updates**. The new update shows on the **production** channel with your message. Customers get it the next time they open the app (it downloads in the background and applies on the following launch).

**What over-the-air updates can and can't do**
- Yes: changes to screens, text and app logic (JavaScript only).
- No: anything that adds a new package, changes permissions, icons, plugins or other native settings. Those still need a new store build (steps A and B) with a higher version number.

## D. Warning

**Never publish an update to the `production` channel unless Claude has reviewed the code changes first.** An update reaches every customer on 1.2.0 straight away, without App Store or Google Play review.
