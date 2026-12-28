# CargoOne — Product Requirements & Status

## Original Problem Statement
Build the Cargo One Driver mobile app using an Expo monorepo with React Native, using the existing Driver Web Portal as the exact functional source of truth and the Customer mobile app as the exact visual/UX source of truth. The Customer mobile app, Driver Web app, and Backend are permanently LOCKED and strictly off-limits for modifications.

## Current Status — 🔒 BASELINE LOCKED (Phase 4 + splash fix + Phase 5 Maps + Phase 6 Live Mode + Phase 7 Startup/Face ID + Phase 8 Home Dashboard + Phase 9 UI/Interaction Polish + Phase 10 ASAP Confirm Status Fix + Phase 11 Driver POD)
- Saved to GitHub ✓
- Pulled to Mac ✓
- Built with `npx expo run:ios --device` ✓
- Installed/launched on physical iPhone ✓
- Phase 4 fully tested on physical iPhone — **PASS** ✓
- Splash fix on-device **PASS** ✓
- **Phase 5 (Maps, no Live Mode) — COMPLETE / LOCKED / PHYSICAL IPHONE TEST PASSED** ✓
- **Phase 6 (Live Mode) — COMPLETE / LOCKED / PHYSICAL IPHONE TESTED WITH KNOWN FOLLOW-UP** ✓
- **Phase 7 (Startup / Loading / Face ID) — COMPLETE / 🏆 GOLDEN LOCKED / PHYSICAL IPHONE TEST PASSED** ✓
- **Phase 8 (Driver Home Dashboard — dark redesign) — COMPLETE / 🏆 GOLDEN LOCKED / PHYSICAL IPHONE TEST PASSED** ✓
- **Phase 9 (Driver UI / Interaction Polish) — COMPLETE / 🏆 GOLDEN LOCKED / PHYSICAL IPHONE TEST PASSED** ✓
- **Phase 10 (ASAP Booking Confirm Status Fix) — COMPLETE / 🏆 GOLDEN LOCKED / PHYSICAL IPHONE TEST PASSED** ✓
- **Phase 11 (Driver POD — Proof of Delivery) — COMPLETE / 🏆 GOLDEN LOCKED / PHYSICAL IPHONE TEST PASSED** ✓

## 🔒 Locked Scope (Permanent)
- `mobile/apps/customer/` — Customer mobile app (visual reference only)
  - **Locked baseline**: tag `customer-r71-16-1-golden` → commit `ac1feef` (2026-09-20).
  - **Local iOS Metro dev-client startup (locked procedure)**: see `/app/memory/CUSTOMER_IOS_METRO_SETUP.md`.
    - Metro: run from `mobile/apps/customer` on the Mac — `npx expo start -c --dev-client --lan`
    - Dev-launcher URL on the iPhone: `http://<ipconfig getifaddr en0>:8081` (plain `http://`, port **8081**, no scheme substitution tricks).
    - Verified working end-to-end on physical iPhone, 2026-10-06.
  - **Driver Metro side-by-side (dual-app sessions)**: see `/app/memory/DRIVER_IOS_METRO_SETUP.md`.
    - Driver Metro pinned to port **8082** via `yarn workspace @cargoone/driver expo start -c --dev-client --lan --port 8082`.
    - Driver iPhone dev-launcher URL: `http://<ipconfig getifaddr en0>:8082`.
    - Known failure if Driver iPhone taps a `:8081` entry: `new NativeEventEmitter() requires a non-null argument` in `useStripe.tsx` (Driver loaded the Customer bundle). Fix: re-enter `http://<IP>:8082` manually.
    - Verified working simultaneously with Customer Metro end-to-end on both physical iPhones, 2026-10-06.
- `frontend/` — Driver web portal (functional reference only)
- `backend/` — FastAPI backend
- `packages/core/` — Shared types + API wrappers
- Driver native configuration — `expo.autolinking.exclude` list in `apps/driver/package.json` keeps Customer-only native modules out (minus `expo-location`, now intentionally autolinked for Phase 6)
- **Phase 5 Maps implementation** — the 9 files listed under "Phase 5 — Locked Files" below are LOCKED
- **Phase 6 Live Mode implementation** — the 7 files listed under "Phase 6 — Locked Files" below are LOCKED
- **Phase 7 Startup / Loading / Face ID implementation** 🏆 GOLDEN LOCKED — the 7 files listed under "Phase 7 — Locked Files" below are LOCKED
- **Phase 8 Driver Home Dashboard implementation** 🏆 GOLDEN LOCKED — `mobile/apps/driver/src/screens/Home.tsx` is LOCKED as the Phase 8 baseline
- **Phase 9 Driver UI / Interaction Polish implementation** 🏆 GOLDEN LOCKED — the 4 files listed under "Phase 9 — Locked Files" below are LOCKED
- **Phase 10 ASAP Booking Confirm Status Fix implementation** 🏆 GOLDEN LOCKED — `mobile/apps/driver/src/screens/BookingDetail.tsx` PROGRESSION map is LOCKED as the Phase 10 baseline
- **Phase 11 Driver POD (Proof of Delivery) implementation** 🏆 GOLDEN LOCKED — the files listed under "Phase 11 — Locked Files" below are LOCKED
- **Background location** — permanently out of scope; no `Always` permission, no `UIBackgroundModes: location`, no `Location.startLocationUpdatesAsync`, no `requestBackgroundPermissionsAsync`

## Driver Mobile Baseline Features
### Phase 1 — Auth
- Login / authentication (bearer token via AsyncStorage)

### Phase 2 / 2B / 2C — Shell + Dashboard
- Home dashboard (dashboard API data)
- Customer-parity visual system (ui.tsx primitives, theme tokens)
- Animated slide-out drawer navigation (AppShell.tsx)
- `@expo/vector-icons` Feather glyphs

### Phase 3 — Available Jobs & Job Details
- Available Jobs list (search, filter, sort, pull-to-refresh)
- Job Details (fixed-price Accept + bidding Submit)

### Phase 4 — Remaining Driver Functions
- My Jobs (bookings + accepted + bids merged, segmented tabs, search)
- Booking Details (Overview / Messages / POD tabs)
- Booking messaging (inline chat with composer; text-only, no attachments)
- Booking status progression (confirmed → travelling → arrived → collected → on_route → delivered)
- Booking cancellation (reason picker)
- POD view-only
- Earnings (dark hero + stat tiles + recent deliveries)
- Fleet (list + add/edit/delete via VehicleEdit)
- Profile (identity card + Edit Profile + Change Password + address summary + reviews preview)
- Edit Profile
- Change Password
- Documents view-only (verification status)
- Notifications (list + detail + deep-links)
- Settings (Legal / Support / Account / Logout)
- Legal (Terms / Privacy / Cookies)
- Logout

### Phase 5 — Maps (NO Live Mode) 🔒 LOCKED
- Available Jobs: List/Map toggle (Customer-parity SegmentedTabs)
- Available Jobs map: multi-pickup markers, bounds-fit camera, zoom/compass controls, tap-to-select → bottom sheet with price/route/CTA
- Job Detail: embedded RouteMap preview with pickup/dropoff pins + polyline, graceful MapFallback when coords missing
- Booking Detail Overview: embedded RouteMap preview (Phase-5 Active Job Map foundation; no live tracking)
- Driver-local `RouteMap` + `MapFallback` + `JobsMap` components (visual parity with Customer `RouteMap`)
- Native: `@rnmapbox/maps@10.1.31` removed from autolinking exclude, plugin added to `app.json`
- Native Info.plist bridge via custom `withCargoOneiOSFixes.js` plugin injecting `MBXAccessToken` from `EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN.trim()` — part of locked native baseline
- `expo-location` **still excluded** — no user-location, no permissions, no tracking

#### Phase 5 — Locked Files
- `mobile/apps/driver/app.json`
- `mobile/apps/driver/package.json`
- `mobile/apps/driver/plugins/withCargoOneiOSFixes.js`
- `mobile/apps/driver/src/components/JobsMap.tsx`
- `mobile/apps/driver/src/components/RouteMap.tsx`
- `mobile/apps/driver/src/screens/AvailableJobs.tsx`
- `mobile/apps/driver/src/screens/JobDetail.tsx`
- `mobile/apps/driver/src/screens/BookingDetail.tsx`
- `mobile/yarn.lock`

#### Phase 5 — Mapbox Token Root Cause & Resolution (factual record)
- **Symptom:** Native Mapbox iOS SDK returned `HTTP status code 403` on the `composite` vector-tile source when running on a physical iPhone, even though the token was correctly delivered to the native SDK via `MBXAccessToken` in `Info.plist`.
- **Root cause:** The previous "Cargo One Production" public token had 3 URL restrictions configured in the Mapbox dashboard. Mapbox explicitly documents that URL-restricted tokens are not compatible with native SDKs (restrictions are only enforceable for web `Referer` headers). The native SDK's requests therefore failed authorization at Mapbox's edge → 403.
- **Resolution:** The Driver app now uses Mapbox's **Default public token** (URLs: N/A — no URL restrictions). Composite TileJSON and Streets v8 TileJSON both return HTTP 200 with this token. The token is loaded locally through `EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN` in `mobile/apps/driver/.env` only.
- **Secret hygiene (hard rule):** The actual token value is NEVER to be committed. It must not appear in `app.json`, source code, tracked `Info.plist`, GitHub, or any tracked file. Only `.env.example` (placeholder) is tracked; the real `.env` is local.

### Phase 6 — Live Mode 🔒 LOCKED
Uber-style, map-first Driver Live Mode. Mirrors the existing Driver Web `frontend/src/pages/portal/driver/Live.jsx` 1:1 for behaviour and reuses the Phase-5 Mapbox foundation for the map canvas. Visual quality parity with the Customer `ActiveJobMap`.
- `LiveMode.tsx` replaces the previous `ComingSoon` placeholder.
- `GET /driver/live/status` on mount; retains last-known lat/lng.
- **Go Online**: foreground location permission → `Location.getCurrentPositionAsync({ accuracy: High })` → `POST /driver/live/online` with `{ lat, lng, accuracy_m }`; shows "You missed N offers" toast from `missed_offers_count`.
- **While online**: two independent loops — 30 s heartbeat (`Location.getCurrentPositionAsync` → `POST /driver/live/heartbeat`), 5 s offer poll (`GET /driver/live/offers`). Both stop on offline/unmount.
- **Map**: driver puck at live_lat/live_lng, one price pin per offer at pickup_lat/lng, tap-pin → bottom sheet.
- **Bottom sheet** (peek/half/full, pure RN, no new animation deps): per-offer card with 60 s countdown from `dispatch_ready_at`, pickup/dropoff addresses + distances/duration, price, Decline (local), Accept.
- **Accept**: inlined `api("/jobs/{id}/claim", { method: "POST" })` (keeps `packages/core` locked); HTTP 409 → "Another driver just took this job" + refresh offers; success → navigate to `BookingDetail` (fallback `JobDetail`).
- **Go Offline**: `POST /driver/live/offline` (idempotent).
- Today's earnings/jobs pill via `GET /bookings/mine` (same compute as web).
- **ASAP per-booking tracking** (`BookingDetail.tsx`): foreground-only `watchPositionAsync` for paid ASAP bookings in `{confirmed, deposit_paid, travelling, arrived, collected, on_route}`, throttled to **≥30 m moved OR ≥45 s elapsed**, posts to `/tracking/{bookingId}` via `DriverAPI.pushTracking`. Stops on unmount, terminal status, cancellation, or permission denial.
- **Native**: `expo-location@~17.0.1` added (matches Customer); removed from `expo.autolinking.exclude`. iOS Info.plist: `NSLocationWhenInUseUsageDescription` only. Config plugin: `["expo-location", { locationWhenInUsePermission }]`. Android: `ACCESS_FINE_LOCATION` + `ACCESS_COARSE_LOCATION`. **No `Always` permission, no `UIBackgroundModes`, no background location.**
- Phase-5 Mapbox token path (`EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN` + `withCargoOneiOSFixes.js` MBXAccessToken bridge) reused unchanged.

#### Phase 6 — Locked Files
- `mobile/apps/driver/src/screens/LiveMode.tsx`
- `mobile/apps/driver/src/components/LiveMap.tsx`
- `mobile/apps/driver/src/components/LiveBottomSheet.tsx`
- `mobile/apps/driver/src/screens/BookingDetail.tsx` *(additive ASAP tracking effect only; existing behaviour unchanged)*
- `mobile/apps/driver/package.json` *(expo-location added, removed from exclude)*
- `mobile/apps/driver/app.json` *(expo-location plugin + Info.plist usage string + Android permissions)*
- `mobile/yarn.lock`

#### Phase 6 — Physical iPhone Test Status
- Live Mode map renders successfully on the physical iPhone ✓
- Driver location marker renders ✓
- Nearby ASAP offers load ✓
- Offer bottom sheet renders ✓
- Go Online reaches the live API ✓
- Go Offline works ✓

#### Phase 6 — Known Follow-Up Issue (not fixed in this phase)
- **`POST /driver/live/heartbeat` returns HTTP 409 during an active online session** on the physical iPhone. Backend contract (`backend/server.py:2728–2744`) raises 409 "Driver is offline" when the user record's `live_online` flag is falsy at the moment the heartbeat is processed. Mobile call sequencing matches the Driver Web Live.jsx 1:1 (heartbeat loop fires only after `setOnline(true)` which only runs after a successful `/driver/live/online`), so this is NOT a mobile sequencing bug. The 409 surfaces during the session, after Go Online succeeded. **Root cause investigation and fix are deferred to a dedicated follow-up ticket. No code changes made in this phase.** No workaround is applied; the heartbeat loop simply logs the error and schedules the next tick (visible location may become stale, which the backend then surfaces as `reason: "stale_location"` on offer polls).

### Phase 7 — Startup / Loading / Face ID 🏆 GOLDEN LOCKED
Driver cold-start experience, verified end-to-end on the physical iPhone. Replaces the plain `ActivityIndicator` with a Driver-branded animated cube loader, and gates the authenticated stack behind a passkey-aware Face ID / Touch ID prompt. Visual language is Driver-native (`#0A0A0A` dark palette + Cargo One red accents) — NOT a copy of Customer's red surface. Behaviour is a 1:1 port of Customer `BiometricGate.tsx` adapted to Driver's `AuthContext`.

- **Verified physical-iPhone sequence** (end-to-end PASS): native iOS splash → Driver branded cube loading screen → Face ID biometric gate → successful unlock → Driver dashboard.
- **Previously-seen crashes resolved and NOT returning**:
  - `ERR_SPLASH_SCREEN_CANNOT_HIDE` — architecturally impossible this phase (no JS `SplashScreen` calls, `expo-splash-screen` remains in `expo.autolinking.exclude`; the iOS static LaunchScreen storyboard generated from `app.json`.`splash` is the only native splash in the pipeline).
  - `Invariant Violation: Invalid transform translateZ: {"translateZ":46}` — resolved by rebuilding the cube as a Hermes-safe **cabinet-style isometric projection** (three parallelogram faces using only `skewX`, `skewY`, `scaleX`, `scaleY`, `rotate`, `translateX`, `translateY`). The file header explicitly bans any future reintroduction of `translateZ`, `matrix`, or any z-axis-dependent transform.
- **DriverLoadingScreen.tsx**: full-bleed `#0A0A0A` surface matching the LaunchScreen; isometric cube; front face shows `assets/loading-mark.png`; Cargo-One-red edges on every face; container Z-rotation 0°→360° linear 10 s loop; scale breath 0.97↔1.03 ease-in-out 1.2 s loop reverse; 320 ms opacity fade-in; all transforms with `useNativeDriver: true`; no reanimated, no new native dep.
- **DriverBiometricGate.tsx**: Driver-branded dark/red fallback surface. Phases `checking → prompting → unlocked → failed`. Reads `/auth/passkey/list` via shared-core `listPasskeys()` (no `react-native-passkey` native dep needed; it stays in Driver's exclude list). Only prompts Face ID when `≥1 passkey` AND `hasHardwareAsync()` AND `isEnrolledAsync()`. 5-second global fuse guarantees the driver cannot be permanently locked out. One-shot per cold start; navigation inside the app does NOT re-trigger.
- **AuthContext.tsx**: 6-second `Promise.race` fuse on `coreMe()` so cold-start hydration can never hang indefinitely.
- **App.tsx**: hydration state renders `<DriverLoadingScreen/>`; authenticated stack is wrapped in `<DriverBiometricGate>`; Login stack rendered directly for `!user` (fresh users never gated).
- **Native config**: `expo-local-authentication@~14.0.1` added and autolinked; iOS `NSFaceIDUsageDescription: "Unlock the Cargo One Driver app with Face ID"` set; `withCargoOneiOSFixes.js` untouched; Mapbox config untouched; `expo-splash-screen` remains excluded; no `Always` location, no `UIBackgroundModes`, no background permissions.

#### Phase 7 — Locked Files
- `mobile/apps/driver/src/components/DriverLoadingScreen.tsx` *(Hermes-safe isometric cube; no executable `translateZ`)*
- `mobile/apps/driver/src/components/DriverBiometricGate.tsx` *(Face ID / passkey gate + fallback UI)*
- `mobile/apps/driver/src/App.tsx` *(hydration = DriverLoadingScreen; authed stack wrapped in DriverBiometricGate)*
- `mobile/apps/driver/src/AuthContext.tsx` *(6-second hydration fuse)*
- `mobile/apps/driver/app.json` *(NSFaceIDUsageDescription added; existing splash/Mapbox config untouched)*
- `mobile/apps/driver/package.json` *(expo-local-authentication added, removed from exclude; `expo-splash-screen` stays excluded)*
- `mobile/yarn.lock`

#### Phase 7 — Physical iPhone Test Status
- Cold-start renders native splash cleanly ✓
- Native splash → cube loader handoff has zero visual flash (`#0A0A0A` ↔ `#0A0A0A`) ✓
- Cube renders without Hermes invariant crash ✓
- AuthContext hydrates within fuse ✓
- Face ID prompt appears when a passkey is enrolled ✓
- Successful Face ID → Driver dashboard ✓
- `ERR_SPLASH_SCREEN_CANNOT_HIDE` did NOT return ✓

#### Phase 7 — Hard Rules (DO NOT violate in future phases)
- **DO NOT reintroduce `translateZ`, `matrix`, or any z-axis-dependent transform** anywhere in the Driver app (Hermes rejects them at the native bridge on RN 0.74).
- **DO NOT re-enable `expo-splash-screen`** or add any JS `SplashScreen.preventAutoHideAsync()` / `SplashScreen.hideAsync()` / `SplashScreen.show()` calls — the iOS static LaunchScreen is the only native splash and must remain so.
- **DO NOT modify `plugins/withCargoOneiOSFixes.js`** for startup/Face ID reasons; Mapbox and all native fixes it owns remain locked.
- **DO NOT change the biometric prompt copy** (`"Unlock Cargo One Driver"` / `"Cancel"` / `"Use passcode"`) or the fallback button labels (`"Try Face ID again"` / `"Log out"`) without an explicit new phase.
- **DO NOT shorten the 5-second gate fuse** or the 6-second AuthContext hydration fuse — they are the only safeguards against a permanently-locked boot.

### Phase 8 — Driver Home Dashboard 🏆 GOLDEN LOCKED
Dark Cargo One Driver Home redesign, verified end-to-end on the physical iPhone 14 and explicitly approved by the user as a **FULL PASS**. Reorganises the dashboard content below the Phase 2C-LOCKED PageHeader into an information-dense, operational Uber-style home. The approved visual source of truth is `memory/mockups/phase8_driver_home_v2_dark.html`.

- **Verified physical-iPhone sequence** (end-to-end PASS): iOS static LaunchScreen → Phase 7 Driver cube loader → Phase 7 Face ID biometric gate → successful unlock → **Phase 8 dark Home dashboard rendered successfully** → user explicitly approved as a FULL PASS. All previous Phase 1–7 behaviour remained intact.
- **Visual direction (locked)**: Cargo One Driver dark dashboard surface `#0A0A0A`; elevated cards `#141414`; inner surfaces `#1A1A1A`; subtle dividers `rgba(255,255,255,0.06)`; white primary typography; muted secondary typography `rgba(255,255,255,0.56)`; Cargo One red (`#D62828`) retained for the dropoff marker, notification badge, and brand accents; warm orange-red (`#F97316 → #FB923C`) for the primary "Open Live Mode" CTA; green `#10B981` for Online / success / verified states; amber `#F59E0B` for pending / in-review; yellow `#F4C430` for the vehicle registration plate chip. Feather icon language preserved. iPhone 14 target.
- **Home structure (locked)**:
  1. Existing PageHeader / bar preserved exactly (hamburger menu, "Hi {firstName}", "Ready to earn today?" subtitle, notification bell with badge, interactions, spacing, typography). Rendered on the dark surface; title/subtitle/bell content passed as JSX nodes with explicit white/muted colours so the component itself is untouched.
  2. Today / Earnings hero card: `TODAY · {date}` eyebrow + Online pill, large `£{today}.00` with offset pence, caption "Earned today · N completed deliveries", 7-segment weekday bar highlighting today, WEEK / MONTH / ALL-TIME strip **INSIDE** the hero, orange-red "Open Live Mode" CTA + 52 px trending-up icon button for Earnings details.
  3. Status banners (conditional): pending / changes_requested / suspended — unchanged semantics; Documents links wired to the real `Documents` screen.
  4. Next up: dark card, "All upcoming →" to `MyJobs`, inner `#1A1A1A` row with booking title, Deposit-paid chip, vertical route track (pickup ring + dropoff red square), price, 44 px white arrow button. Taps the full row → `BookingDetail` with `{ bookingId }`.
  5. Your bids: compact card with amber/green pending-vs-accepted progress bar, two stat tiles (Pending / Accepted), "N jobs near you · Browse →" pill → `AvailableJobs`.
  6. Documents: compact card with shield badge, "N documents in review" summary, dynamic segmented status bar (green verified / amber pending / red rejected / off), "Manage documents →" → `Documents`.
  7. Fleet: compact card with truck tile, default vehicle row (type · Default · yellow plate · status pill), "N vehicles · N active · N capabilities" footer, "Manage →" → `Fleet`.
  8. Rating + Messages: **side-by-side mini cards**. Rating 5.00 + star bar + review count → `Profile`. Messages unread count + "Open inbox →" → `MyJobs`.
- **Navigation fixes (locked)** — four pre-existing `Alert.alert("ships in a later phase")` stubs replaced with real routes to screens that already exist:
  - Pending-banner tap → `nav.navigate("Documents")`
  - Changes-requested "Update documents" → `nav.navigate("Documents")`
  - Next-up booking tap → `nav.navigate("BookingDetail", { bookingId })`
  - Documents "Manage documents →" → `nav.navigate("Documents")`
  No new routes, no new backend endpoints, no new API wrappers.
- **Implementation footprint**: contained entirely in `mobile/apps/driver/src/screens/Home.tsx`. The `DARK` palette lives as a local constant inside Home.tsx — not added to the shared theme, so no other screen or locked phase can be visually affected. Reuses existing primitives from `../ui` verbatim: `Page` (passed `bg="#0A0A0A"` via existing prop), `PageHeader`, `IconButton`, `Icon`, `PrimaryButton`, `colors.brand`, `space`. No shared primitive redesigned. No `ui.tsx` / `PageHeader` / `AppShell` changes.
- **Data flow**: existing `DriverAPI.dashboard() / listNotifications() / messagesUnreadCount() / resubmitVerification()` preserved. No backend contract changes, no new endpoints, no hard-coded mock values.
- **Native / dependency footprint**: zero. No `app.json`, `package.json`, or `yarn.lock` changes. No new deps. No native config change. No translateZ / matrix transforms. No animations beyond the primitives already in place.

#### Phase 8 — Locked Files
- `mobile/apps/driver/src/screens/Home.tsx` *(entire Phase 8 implementation; dark redesign + four stale-alert → real-route fixes)*
- `memory/mockups/phase8_driver_home_v2_dark.html` *(approved visual source of truth; stored for future reference / future-phase alignment)*

#### Phase 8 — Physical iPhone Test Status
- Driver app launched successfully on physical iPhone 14 ✓
- Phase 7 native splash → cube loader → Face ID gate flow remained intact ✓
- Successful biometric unlock reached Driver Home ✓
- Phase 8 dark Home dashboard rendered successfully ✓
- All navigation fixes verified (Documents / BookingDetail / Fleet / Available Jobs / Profile / MyJobs) ✓
- User explicitly approved the final Home dashboard as a **FULL PASS** ✓

#### Phase 8 — Hard Rules (DO NOT violate in future phases)
- **DO NOT revert the dark Cargo One Driver Home design** back to the previous light dashboard.
- **DO NOT redesign the PageHeader / bar** — Phase 2C locked, re-affirmed in Phase 7 and Phase 8.
- **DO NOT introduce a second visual theme** on the Home screen (no light-mode toggle, no hybrid).
- **DO NOT replace the approved Home composition** (hero / next-up / your-bids / documents / fleet / rating + messages ordering) without an explicit new phase/change request from the user.
- **DO NOT alter the four locked navigation fixes** (Documents x3, BookingDetail x1) without explicit authorization.
- **DO NOT modify the existing Phase 7 native startup / loading / Face ID implementation** as part of any Home work.
- **DO NOT reintroduce `translateZ` or `matrix` transforms** anywhere.
- **DO NOT re-enable `expo-splash-screen`**.
- **DO NOT modify the background-location restriction** or any Phase 6 Live Mode behaviour as part of Home work.
- **Any future Home redesign requires a new explicit phase/change request from the user.**

## Code Architecture
- `/app/backend/` — FastAPI (LOCKED)
- `/app/frontend/` — React web Customer + Driver portals (LOCKED)
- `/app/mobile/` — Expo monorepo
  - `apps/customer/` — Customer mobile (STRICTLY LOCKED)
  - `apps/driver/` — Driver mobile (ACTIVE)
  - `packages/core/` — Shared types, auth, API endpoints (LOCKED)

## Key Driver API Endpoints (all pre-existing)
- `GET /driver/dashboard`
- `GET /jobs/nearby`, `GET /jobs/:id`, `POST /jobs/:id/accept`, `POST /jobs/:id/bids`
- `GET /bookings/mine`, `GET /driver/accepted-jobs`, `GET /driver/my-bids`
- `GET /bookings/:id`, `POST /bookings/:id/status`
- `GET/POST /bookings/:id/messages`, `POST /bookings/:id/messages/mark-read`
- `GET /bookings/:id/pod`
- `GET /driver/cancel-reasons`, `POST /driver/bookings/:id/cancel`
- `GET /driver/vehicles`, `POST/PUT /driver/vehicles[/:id]`, `DELETE /driver/vehicles/:id`
- `GET /catalog/capabilities`, `GET /catalog/vehicles`
- `GET /users/me/documents`
- `GET /notifications`, `POST /notifications/:id/read`
- `PUT /auth/me`, `POST /auth/me/change-password`
- `GET /users/:id/reviews`

## Known Limitations (backend-driven, not invented)
- POD **capture** omitted — needs `expo-image-picker` + signature canvas (excluded native deps)
- Document **upload** omitted — same reason; status viewing works
- Profile photo **upload** omitted — same reason; display works
- Reviews reply **omitted** from Profile — API exists (`replyToReview`) for a later phase
- **Delete account** omitted — backend has no Driver self-delete endpoint
- **Notification chime** omitted on mobile — uses pull-to-refresh instead

## 🏆 Phase 9 — Driver UI / Interaction Polish (COMPLETE / GOLDEN LOCKED)
Physical iPhone test result: **FULL PASS** ✓

### Phase 9 — Fixes Delivered
1. **Live Mode header** — Top-left menu/back button no longer overlaps the "Live Mode" title. Button fully visible and tappable. Safe-area handling correct (`SafeAreaView`).
2. **Live Mode bottom sheet** — "Looking for nearby jobs" handle is draggable (`PanResponder`). Vertical drag transitions between peek / half / full snap positions; short handle tap/cycle behaviour retained; horizontal gestures do not interfere; inner ScrollView remains functional.
3. **Available Jobs spacing** — List/Map segmented controls, sort chips, and pricing chips given modest additional vertical spacing. No functionality or filtering behaviour changed.
4. **Job Detail bidding keyboard** — Numeric keyboard no longer covers the bid amount/input area. Bid card auto-scrolls into view on focus via `KeyboardAvoidingView` + `ScrollView` with `automaticallyAdjustKeyboardInsets` and an `onBidFocus` handler. Bid amount, optional message, validation, cancel, and submit behaviour unchanged.
5. **Job Detail hook-order hotfix** — Fixed "Rendered more hooks than during the previous render" crash. Three Phase-9 hooks (`scrollRef = useRef`, `bidY = useRef`, `onBidFocus = useCallback`) were previously declared after the `loading`/`error` early returns and so were skipped on the initial render. They have been moved above all conditional early returns so React sees the same hook sequence on every render. Tapping an Available Job now reliably opens Job Detail.

### Phase 9 — Startup Baseline Reverified on iPhone
- Native splash passes ✓
- Driver cube loading screen passes ✓
- Face ID biometric gate passes ✓
- Dashboard loads successfully ✓

### Phase 9 — Locked Files
- `mobile/apps/driver/src/screens/LiveMode.tsx`
- `mobile/apps/driver/src/components/LiveBottomSheet.tsx`
- `mobile/apps/driver/src/screens/AvailableJobs.tsx`
- `mobile/apps/driver/src/screens/JobDetail.tsx`

### Phase 9 — Hard Rules (any future change requires an explicitly authorized new phase)
- **DO NOT** modify any of the four Phase 9 locked files without explicit new-phase authorization from the user.
- **DO NOT** redesign Home / modify Customer mobile / modify Driver web / modify backend / modify shared core/API.
- **DO NOT** modify Live Mode business logic, native dependencies, `app.json`, `package.json`, or `yarn.lock`.
- **DO NOT** change the startup architecture, re-enable `expo-splash-screen`, or re-introduce `translateZ`/`matrix` transforms.
- **DO NOT** perform unrelated cleanup inside Phase 9 files.
- **DO NOT** commit or push unless explicitly instructed — user handles Save to GitHub manually.

## 🏆 Phase 10 — ASAP Booking Confirm Status Fix (COMPLETE / GOLDEN LOCKED)
Physical iPhone test result: **FULL PASS** ✓

### Phase 10 — Verified physical-iPhone flow
Live Mode → Go Online → receive ASAP offer → Accept ASAP job → Booking Detail → Deposit Paid → tap **Confirm booking** → booking advances to **Travelling**.
- No HTTP 400.
- No "Invalid status" error.
- Existing next-step UI ("Mark arrived") appears correctly.
- All other Booking Detail flows (travelling → arrived → collected → on_route → delivered, cancellation, messages, POD, ASAP location tracking) remain functional.

### Phase 10 — Root cause (documented so this cannot regress)
Backend `POST /bookings/{booking_id}/status` (`backend/server.py:3915`) accepts only:
`travelling`, `arrived`, `collected`, `on_route`, `delivered`, `cancelled`.
It does **NOT** accept `confirmed`.
Driver Web (`frontend/src/pages/portal/driver/BookingDetail.jsx` STATUS_FLOW) correctly sends `deposit_paid → travelling`. Driver mobile previously (incorrectly) sent `deposit_paid → confirmed`, triggering HTTP 400 "Invalid status".

### Phase 10 — Fix delivered
Single-file surgical change in `mobile/apps/driver/src/screens/BookingDetail.tsx` PROGRESSION map:
```ts
{ from: "deposit_paid", to: "travelling", label: "Confirm booking", icon: "check-circle" }
```
The legacy `confirmed → travelling` fallback row is retained as a safety net for any booking already stuck in a `confirmed` state. Explanatory comment added above the PROGRESSION map documenting the backend contract so future edits cannot silently reintroduce `confirmed`.

### Phase 10 — Locked Files / Scope
- `mobile/apps/driver/src/screens/BookingDetail.tsx` — PROGRESSION map (and the surrounding backend-contract comment) are the Phase 10 baseline. Do not reintroduce `to: "confirmed"` for any `from:` row.

### Phase 10 — Hard Rules (any future change requires an explicitly authorized new phase)
- **DO NOT** change the Driver-mobile BookingDetail PROGRESSION map, CANCELLABLE set, or TRACKING_ACTIVE_STATUSES without explicit new-phase authorization.
- **DO NOT** modify backend `/bookings/{id}/status` validation / Customer / Driver Web / packages/core as part of mobile booking work.
- **DO NOT** modify any Phase 9 locked file (LiveMode, LiveBottomSheet, AvailableJobs, JobDetail).
- **DO NOT** modify any Phase 1–8 locked file.
- **DO NOT** change `app.json`, `package.json`, `yarn.lock`, or native dependencies.
- **DO NOT** commit or push unless explicitly instructed — user handles Save to GitHub manually.

## 🏆 Phase 11 — Driver POD (Proof of Delivery) (COMPLETE / GOLDEN LOCKED)
Physical iPhone test result: **FULL PASS** ✓ — complete start-to-finish POD flow verified end-to-end on-device.

### Phase 11 — Verified physical-iPhone flow
Live Mode → Go Online → ASAP offer accepted → Booking Detail → Deposit Paid → Confirm booking (Phase 10) → status progression → **POD tab** → add delivery photos (Camera + Library) → customer signature on canvas → optional delivery note → **Submit POD** → `delivered_at` set backend-side, booking status transitions to `pod_uploaded`, customer "Delivery complete!" push fires, pane flips to **POD uploaded ✓** view → reopen booking later and uploaded POD still persists via `GET /bookings/{id}/pod`.

### Phase 11 — Locked POD functionality
- POD upload / submission (`POST /bookings/{id}/pod`)
- Delivery photos (camera + photo library, multi-select, remove per-photo, base64 JPEG payload)
- Customer signature capture (native canvas via `react-native-signature-canvas` + `react-native-webview`, base64 PNG payload, Clear control, "Sign here" placeholder)
- Delivery notes (optional free text, backend default `"Delivered as agreed."`)
- GPS capture (best-effort `expo-location` snapshot at submit, swallows failures — identical to Driver Web)
- Timestamp (backend-owned on the created POD doc)
- Live submit-readiness checklist (photos count, signature captured, GPS attempted, timestamped)
- Submit gating (disabled unless ≥1 photo AND signature)
- Inline error state (friendly surface for permission denial or API error)
- Loading / submitting state on the Submit button
- **POD Uploaded** confirmation state (green banner, timestamp, notes, GPS coords, photo grid, signature image)
- Booking Detail **POD tab** (Overview / Messages / POD structure preserved from Phase 4)
- Delivery-complete customer push notification (backend-owned, triggered by the upload)
- Full physical-iPhone start-to-finish flow

### Phase 11 — Locked Files
- `mobile/apps/driver/src/components/SignaturePad.tsx` *(new file, Phase 11 baseline)*
- `mobile/apps/driver/src/screens/BookingDetail.tsx` *(PODPane + PodStep + ChecklistRow + related styles are the Phase 11 baseline — the Phase 10 PROGRESSION map inside this file remains independently locked)*
- `mobile/apps/driver/package.json` *(Phase 11 dependency set + autolinking exclude is the baseline — `expo-image-picker`, `react-native-webview`, `react-native-signature-canvas` added; `expo-image-picker` removed from `expo.autolinking.exclude`)*
- `mobile/apps/driver/app.json` *(Phase 11 iOS Info.plist permission strings and `expo-image-picker` plugin block are the baseline — `NSCameraUsageDescription`, `NSPhotoLibraryUsageDescription`)*

### Phase 11 — Backend / Web / Customer / Core contract (unchanged, consumed as-is)
- Backend: `POD`/`PODUpload` schema at `backend/server.py:354–359`, endpoints at `backend/server.py:4443–4486`, status transition `→ "pod_uploaded"` and `delivered_at = now` are owned by the backend upload handler.
- Driver Web: `frontend/src/pages/portal/driver/BookingDetail.jsx` was the source-of-truth reference; **unchanged**.
- Customer: `mobile/apps/customer/src/screens/BookingDetail.tsx` POD view-only remains unchanged.
- Shared core: `mobile/packages/core/src/endpoints.ts` `DriverAPI.uploadPOD` / `DriverAPI.fetchPOD` wrappers consumed as-is; **unchanged**.

### Phase 11 — Hard Rules (any future change requires an explicitly authorized new phase)
- **DO NOT** modify any Phase 11 locked file (SignaturePad.tsx, BookingDetail.tsx POD section, package.json Phase 11 deps + autolinking exclude, app.json Phase 11 permissions + plugin) without explicit new-phase authorization.
- **DO NOT** invent new POD fields; the backend `PODUpload` schema is the sole contract.
- **DO NOT** change the Phase 10 PROGRESSION map (`deposit_paid → travelling`).
- **DO NOT** modify any Phase 9 locked file (LiveMode, LiveBottomSheet, AvailableJobs, JobDetail).
- **DO NOT** modify any Phase 1–8 locked file.
- **DO NOT** modify backend / Driver Web / Customer / `packages/core` as part of POD work.
- **DO NOT** re-add `expo-image-picker` to the autolinking exclude list; **DO NOT** remove webview/signature-canvas/image-picker from `dependencies`.
- **DO NOT** change `plugins/withCargoOneiOSFixes.js`, the startup / splash / Face ID architecture, or re-enable `expo-splash-screen`.
- **DO NOT** commit or push unless explicitly instructed — user handles Save to GitHub manually.

## 📋 Future Phases (NOT started — require explicit authorization)
Each future phase must start from the locked baseline.

### P1 — Phase 6 Follow-Up: Heartbeat 409 Root-Cause & Fix
- `POST /driver/live/heartbeat` returns HTTP 409 "Driver is offline" during an active Phase-6 session on the physical iPhone (see Phase 6 — Known Follow-Up Issue above).
- Phase-6 code remains locked; this ticket is read-only investigation first, then minimal targeted fix (likely on the mobile side only — Customer, Driver Web, backend, and shared core stay locked).

### P2 — POD Capture
- `expo-image-picker` (photo capture of delivery)
- Signature canvas library
- POD upload to `/bookings/:id/pod`

### P2 — Documents Upload
- `expo-image-picker` (shared with POD)
- Upload to `/users/me/documents`

### P2 — Profile Photo Upload
- `expo-image-picker`
- Upload via `/users/me/documents` with `doc_type: profile_photo`

### P3 — Passkeys (Face ID / Touch ID)
- `react-native-passkey`
- Settings → Passkeys row

### P3 — Push Notifications
- `expo-notifications` + chime
- Register token via `/users/me/push-tokens`

### P3 — Review Reply from Profile
- Already-existing `replyToReview` endpoint
- Inline textarea on each review row

## Development Guardrails
- Driver web is the functional source of truth
- Customer mobile is the visual source of truth
- Reuse existing API wrappers; never invent endpoints
- Never modify Customer / Driver web / backend / shared core
- Native autolinking excludes must only be touched when a new native dep is explicitly authorized
- No commits/pushes by the agent — user handles Save to GitHub manually

## Dev Environment Learnings (2026-10-09)
- Customer Metro (verified by user): `cd ~/Documents/GitHub/Cargo-one/mobile && yarn workspace @cargoone/customer expo start -c --dev-client --lan --port 8081`
- Never start Customer Metro from `~/Documents/GitHub/Cargo-one-driver-build` → white screen after bundle load. White-screen triage: check folder/port/duplicate react-native BEFORE any code rollback. See `CUSTOMER_IOS_METRO_SETUP.md`.
- Driver Metro (verified by user via lsof cwd): `cd ~/Documents/GitHub/Cargo-one-driver-build/mobile && yarn workspace @cargoone/driver expo start -c --dev-client --lan --port 8082`
- Device tests run from the wrong clone are invalid. The Messages→Chat fix still needs a re-test from `Cargo-one`.

## Chat/POD deep-link destinations (2026-10-09)
- Finding: golden baseline never had working Chat/POD routing (placeholders); not lost in rebuild. Web had the same gap for live ASAP + Dispatch `#messages` bug.
- Customer app: `resolveBookingTab(target, title)` in `pushNotifications.ts` — backend `target` wins, else title fallback ("Message from…"→chat, "Delivery complete…"→pod). Used by App.tsx PushBridge + Messages.tsx notification rows. Push title merged into payload. Keep fallback after backend deploy.
- Web: BookingDetail accepts `#chat`/`#messages`/`#pod`; deep-link skips the live-ASAP→Dispatch redirect. Dispatch Message button → `#chat`. Tested: /app/test_reports/iteration_r70_chat_pod_deeplink.json (8/8 pass).
- Backend (user deploys): server.py `send_message` push adds `"target": "chat"`; `upload_pod` push adds `"target": "pod"`.
- R71.13b diagnostic logs removed from Customer BookingDetail.tsx/Messages.tsx (2026-10-10, user-approved; routing confirmed, chat send verified on iPhone).

## Chat send fix (2026-10-09, user-approved core edit)
- Bug: `CustomerAPI.sendMessage` (packages/core/src/endpoints.ts) posted `{ body }`; backend `MessageCreate` expects `{ text }` → messages stored with empty text (pre-existing since golden). Fixed to `{ text: body }`. Verified via curl: old shape → text '', new shape → saved.
- Messages already sent with old shape stay blank (data, not fixable client-side).
- BACKLOG (P1, separate task, user said later): Driver app has NO push notifications — never registers push token; `expo-notifications` excluded from Driver autolinking. Needs Driver code + native rebuild (pod install/Xcode). Plan first, get approval.
- Pending prod redeploy: backend `server.py` (`target` on chat/POD pushes) + web portal (BookingDetail.jsx hash tabs, Dispatch.jsx #chat).

## LOCKED Customer baseline: `customer-r71-17-chat-pod-golden` (2026-10-10, user-approved)
- Commit `593358b` (annotated tag). Supersedes `customer-r71-16-1-golden` as the Customer rollback point.
- Includes: Fix A/A-2 (push dedupe), Fix B (focus refresh), Fix E (biometric loading screen), Phase 1/1b (initialTab routing + ASAP redirect exception), Phase 2/3 (Chat + POD tabs), title fallback `resolveBookingTab`, chat send fix (`{ text }`), R71.13b diagnostics removed. Verified on physical iPhone (Messages/notifications → Chat/POD, two-way chat) and production deployed.
- Customer Metro: `cd ~/Documents/GitHub/Cargo-one/mobile && yarn workspace @cargoone/customer expo start -c --dev-client --lan --port 8081`
- Do not modify Customer app without explicit user authorization.

## Driver push notifications v1 (2026-10-10, user-approved) — COMPLETE, iPhone-tested 2026-10-10
- Driver only. `package.json`: + `expo-notifications ~0.28.19`, + `expo-device ~6.0.2`; `expo-notifications` removed from autolinking exclude (rest unchanged). `app.json`: `owner: cargo-one-uk`, `extra.eas.projectId: 79d831f0-8213-4844-95f5-7ac3fadb4866`.
- New `src/pushNotifications.ts` (same logic as Customer), `src/pushRoutes.ts` (pure mapping, no native import), `src/PushBridge.tsx` (register on login / unregister on logout). `App.tsx` loads PushBridge via lazy `require` inside authenticated tree only (keeps native module out of boot chain — reason it was excluded in 276b4d0) + navigationRef.
- Routing: booking_id → BookingDetail (chat target/"Message from" → Messages tab; pod/"Delivery complete" → POD tab); job_id → JobDetail; doc_id/doc_types/"You're approved!" → Documents; else → Notifications. Driver Notifications screen uses same mapping.
- Mac: Cargo-one-driver-build → tag `driver-pre-push-checkpoint`, pull, `yarn install` (mobile), `bundle exec pod install` (apps/driver/ios), Xcode build, Driver Metro 8082. Possible blocker: APNs key for `co.uk.cargoone.driver` in EAS project.
- Rollback: `git restore --source=driver-pre-push-checkpoint -- mobile/apps/driver` + `bundle exec pod install` + rebuild. Earlier Driver golden: `driver-r71-16-h-golden`.

## LOCKED Driver baseline (pre-push): `driver-r71-17-pre-push-golden` (2026-10-10, user-approved)
- Commit `593358b` — last Driver state BEFORE push notifications v1 (`b465e02`). Supersedes `driver-r71-16-h-golden` (2026-09-22) as Driver rollback point.
- Rollback (Mac, Cargo-one-driver-build): `git restore --source=driver-r71-17-pre-push-golden -- mobile/apps/driver` → `cd mobile && yarn install` → `cd apps/driver/ios && bundle exec pod install` → Xcode rebuild.

## Driver push v1 — verified notes (2026-10-10)
- Driver push v1 COMPLETE — iPhone-tested 2026-10-10 (banner arrives; tap opens the booking's Messages tab). Customer unaffected.
- APNs push key `MDN3T637V3` (team `76XPJG3C72`) assigned to `@cargo-one-uk/cargoone-driver` via `eas credentials` (shared with Customer). `mobile/apps/driver/eas.json` added (development profile: developmentClient, internal).
- Driver iOS pods: use `bundle exec pod install` in `apps/driver/ios` — plain `pod install` fails with `quirks_mode` (Ruby `json` pin in Gemfile).
- Xcode: Push Notifications capability added in Signing & Capabilities (CargoOneDriver target).
- After a fresh install, connect the dev client via "Enter URL manually": `http://<Mac IP>:8082`.
- White screen between launch logo and app = dev-client bundling only; release/TestFlight builds don't show it.

## LOCKED Driver baseline: `driver-r71-17-push-golden` (2026-10-10, user-approved)
- Commit `36504a0` (annotated tag) — Driver push v1, iPhone-verified. Supersedes `driver-r71-17-pre-push-golden` (`593358b`) as the current Driver golden; keep that one as the pre-push rollback.
- `mobile/apps/driver/eas.json` was added after this commit (config-only, not app code) and lands in the next commit.
- Driver Metro: `cd ~/Documents/GitHub/Cargo-one-driver-build/mobile && yarn workspace @cargoone/driver expo start -c --dev-client --lan --port 8082`
- Do not modify Driver app without explicit user authorization.

## Customer JobDetail — pay deposit after driver accepts (2026-10-10, user-approved) — COMPLETE, iPhone-tested
- Bug (pre-existing since golden): scheduled fixed-price (and bid, if customer left Payment) jobs with `status=accepted` + `assigned_driver_id` showed "Awaiting Deposit" but no way to pay; only "No bids yet"/"Review bids".
- Fix (Customer `screens/JobDetail.tsx` only, mirrors web JobDetail "Continue to Payment"): accepted box (driver name + rating) + "Continue to payment" → `CustomerAPI.createBooking(jobId)` (idempotent) → `Payment`. Bids button hidden for fixed-price and awaiting-deposit jobs. ASAP explicitly excluded (`service_timing !== "asap"`).
- Verified: tsc pass; preview curl flow (fixed job → driver accept → job fields present → createBooking returns same booking twice, deposit £35). Test job left in preview DB: `f26286f6-…` "QA fixed deposit test".
- Next queue (user order): Heartbeat 409 fix → Job offer alerts (push) → TestFlight via Xcode Archive.

## LOCKED Customer baseline: `customer-r71-18-deposit-golden` (2026-10-11, user-approved)
- Commit `bd29359` (tag created on user's Mac and in agent env). Supersedes `customer-r71-17-chat-pod-golden` (`593358b`), which stays as the previous rollback.
- Adds over r71-17: JobDetail accepted box + "Continue to payment" for scheduled fixed-price/bid jobs (ASAP excluded). iPhone-tested: fixed job → driver accepts → green box → Continue to payment → deposit paid → chat/contact unlocked.
- Rollback (Mac, Cargo-one): `git restore --source=customer-r71-18-deposit-golden -- mobile/apps/customer` (or `customer-r71-17-chat-pod-golden` for the previous one).

## Tags confirmed on user's Mac (2026-10-11)
- `customer-r71-18-deposit-golden` (`bd29359`), `driver-r71-17-push-golden` (`36504a0`), `driver-r71-17-pre-push-golden` (`593358b`).

## Heartbeat 409 — PARKED: NOT REPRODUCED (2026-10-11, user decision)
- User: Live Mode online/offline works on iPhone, offers arrive, Driver web portal never opened. No changes to LiveMode.tsx or backend.
- Evidence (prod read-only, deployer RCA `/app/deployer-agent-docs/RCA_7f49054c-...MD`): `live_online` is account-global, flipped false ONLY by POST /driver/live/offline; single prod DB, 2 pods; driver heartbeats advancing normally 7 days. Prod access logs not retained. Theory if it recurs: concurrent session Go Offline + LiveMode swallows 409 (stays "online"). Fix options recorded: auto re-online on 409 / truthful offline UI / backend per-device presence.

## ASAP job offer alerts (push) v1 (2026-10-11, user-approved) — COMPLETE: iPhone-tested + production deployed 2026-10-11
- Backend `server.py`: `_send_asap_offer_alerts` / `_asap_offer_alert_loop` / `_start_asap_offer_alerts` (after `_driver_is_capable`). Steps 0/30/90/180/300 s (+1 s, matches DISPATCH_RADIUS_LADDER). Eligible: role driver, status active, live_online, live_updated_at ≤ 15 min, capable, not blocked, not busy on ASAP, within current job radius. Dedupe: atomic `$addToSet offer_alerted_driver_ids` (cross-pod safe). Push-only via `_deliver_expo_push` (NO inbox record). Logged in dispatch_log as `push_alerted`. Loop stops when `_dispatch_eligible` false or `dispatch_ready_at` changed.
- Hooks (1–2 lines each): `_finalise_paid_deposit` (only when ASAP job update modified) and driver-cancel ASAP re-dispatch.
- Push: title "New ASAP job nearby · £{accepted_price}", body "{pickup} → {dropoff} · {d} mi away", data `{type: "asap_offer", job_id}`.
- Driver `pushRoutes.ts`: `type === "asap_offer"` → LiveMode (no LiveMode.tsx change). JS only, no native rebuild.
- Preview test (/tmp/asap_alert_test.py, Expo send stubbed): locked-phone driver (5-min-old location, 0.8 mi) alerted at t=0.2 s; 15.9 mi driver alerted only at 30 s step; 20-min-stale driver never; duplicate deposit webhook no-op; no duplicate pushes; heartbeat+claim 200; cancelled job B got no further pushes; all loops exited; 0 inbox docs; 3 dispatch_log rows.
- Known limit: in-process asyncio task — a pod restart inside the 5-min window skips remaining steps (Live Mode polling unaffected).

## LOCKED Driver baseline: `driver-r71-18-offer-alerts-golden` (2026-10-11, user-created on Mac)
- Commit `55846ec` — contains ASAP offer alerts (backend `_start_asap_offer_alerts` + Driver `pushRoutes.ts` asap_offer → LiveMode). Supersedes `driver-r71-17-push-golden` (`36504a0`), kept as previous rollback; `driver-r71-17-pre-push-golden` (`593358b`) = pre-push.
- Driver/backend files identical between 55846ec and HEAD at tagging time. VERIFIED 2026-10-11: iPhone (Live Mode online → backgrounded → customer paid ASAP deposit → banner → tap opened Live Mode → Accept worked); backend deployed to production.
- Known limitations: single-server (in-process) alert task — pod restart inside the 5-min window skips remaining steps; drivers alerted in the first round are NOT re-alerted after a driver cancel/re-dispatch (`offer_alerted_driver_ids` persists on the job).

## Delivered (pod_uploaded) bookings on Customer side (2026-10-11, user-approved) — PREVIEW-TESTED (web), APP DEVICE TEST PENDING
- Root cause: POD sets booking+job `status=pod_uploaded`; Customer filters/redirect only knew completed/delivered/cancelled. `completed` only via web "Confirm delivery & complete" (no payment role — payment settled customer↔driver before POD).
- Customer app (JS only): Bookings PAST + Home active filter include pod_uploaded/delivered; BookingDetail no ASAP→Dispatch redirect for delivered; "Cancel & request refund" hidden when delivered; "Leave a review" when delivered and no review yet (`/bookings/{id}/review/mine` via core `api`, refetched on focus); Dispatch shows "Delivered" for pod_uploaded; customer theme label pod_uploaded → "Delivered".
- Web: Bookings PAST + isActiveAsap, Dashboard active filter, BookingDetail redirect guard/phase/banner hidden/review UI on pod_uploaded; customer badges map pod_uploaded → "Delivered" (shared theme.js untouched, Driver web keeps "POD Uploaded").
- Backend (approved): `DELIVERED_BOOKING_STATUSES` + 409 "This booking has been delivered and can no longer be cancelled or refunded" in `customer_cancel_booking` and `_customer_cancel_and_refund_impl`. Review endpoint already accepted pod_uploaded (no change).
- Verified: curl (409 both endpoints, review 200 on pod_uploaded); Playwright (Past list + Delivered badges, no redirect, no banner, leave-review visible / my-review card when reviewed, active ASAP still → Dispatch); Customer tsc pass. Preview test data: bookings 82dd0acb… (no review), 032abea3… (reviewed).
- Web "Confirm delivery & complete" button still shown on pod_uploaded (untouched).
- 2026-10-11 follow-up (user-approved shared-core edit, Customer path only): `CustomerAPI.submitReview` posted to non-existent `/reviews` (404). Now `POST /bookings/{id}/review` `{ rating, comment, photos: [] }`. DriverAPI untouched. Verified preview: 1st review on pod_uploaded booking saved, 2nd → 409 "You have already reviewed this booking."; Customer + Driver tsc pass. iPhone: delivered-booking fix PASSED; review submit re-test pending after pull.
- 2026-10-11 follow-up: (a) Customer app BookingDetail review button — `fetchMyReview` now runs via useEffect when the booking finishes loading (isDelivered flips) AND on focus (useFocusEffect), so "Leave a review" shows when none exists and hides after submit. tsc pass; device test pending. (b) Web BookingDetail: "Confirm delivery & complete" removed for pod_uploaded (+ unused `completeBooking` removed); backend `/bookings/{id}/complete` untouched. Playwright on fresh delivered booking dab7ebb6…: no confirm button, Leave a review → submit → my-review card shown.

## Customer app ASAP Live booking (Dispatch) parity fix (2026-10-11, user-approved) — PREVIEW-TESTED, DEVICE PENDING
- History: Dispatch/Payment/BookingConfirmed/core bookings+api unchanged since `customer-r71-16-1-golden` (only pod_uploaded line); backend dispatch/booking/tracking/claim/status unchanged → pre-existing gap, not a regression.
- Fix (Customer JS only): Dispatch takes optional `bookingId` param (BookingConfirmed + BookingDetail pass it; App.tsx type); lookup retried every dispatch poll until found (newest non-cancelled booking for job); status = furthest of booking/dispatch (STATUS_RANK); web-parity phases (Finalising booking / Finding a driver / Driver accepted / Driver on the way / Driver arriving / Cargo collected / Job in progress / Delivered); "Payment required" only if booking unpaid AND job not confirmed/dispatch_ready/deposit_paid and not dispatch_eligible; tracking polls from accepted; all polls restart on AppState active; "Open live tracking" (bounced back via BookingDetail redirect) → "Message driver" (BookingDetail initialTab chat) shown only when driver assigned + deposit paid + not delivered.
- Verified: tsc; /tmp/dispatch_state_test.js on real preview snapshots of full ASAP sequence (9/9) + 5 stale/missing-booking cases.
- 2026-10-12 iPhone results (after pull c69bbb3): Dispatch parity PASSED (deposit paid → Finding a driver; Driver accepted + Message driver → Chat/back; all live stages; lock/resume catches up; after POD Delivered + no Cancel & refund). Earlier PASSED: web Past/Leave a review/Confirm removed; app review submit endpoint fix.
- NOT YET VERIFIED (blocked by network errors on ZTE U50 hotspot ~13:50–14:05): app Past list for delivered ASAP + no cancel from Past; app "Leave a review" on fresh delivered booking (fix 3aa7df2).
- Errors seen: Customer GET /auth/me, /bookings/mine, /jobs/mine, /notifications, /messages/summary → Cloudflare 520 + "network failure"; Driver POST /tracking/{id} → "network failure". Read-only prod check requested (pods/logs/offer-alert task/tracking saves).
- 2026-10-12 prod incident RCA (deployer, read-only; `/app/deployer-agent-docs/RCA_3900a78d-...MD`): 520s were ORIGIN-SIDE. Pod OOMKilled (exit 137) at 12:58:19 UTC at tier_0 512Mi limit (restart_count=2); second replica failed startup probe until 12:58:39 → ~12:57–12:59 UTC no healthy pod. No 5xx lines (worker killed → log gap). Driver tracking for booking 19f1a973: 12 points saved 12:53:50–12:55:35, POD 12:55:48 → no tracking loss. No offer-alert errors logged. Suggested: raise tier (Deployment Panel → Resources); reduce memory: cache/throttle Google Distance Matrix on every GET /tracking, bound push fan-out/offer-alert task. Separate: prod email key invalid; Stripe uses a test-mode secret key in prod.

## Memory/OOM follow-up (2026-10-12, user-approved backend change) — PREVIEW-TESTED, DEPLOY PENDING
- `server.py`: ONE shared `httpx.AsyncClient` for Google calls (`_google_client()`; Distance Matrix + Places autocomplete + Place details; closed on shutdown). `_cached_tracking_eta(booking_id, target, …)`: ≤1 Distance Matrix call per (booking, target) per 60 s per pod; result (incl. None) reused; expired entries purged on write. GET /tracking response shape unchanged.
- Verified preview: 3 GETs /tracking within 3 s → 1 Google attempt; eta/remaining_miles/target/last_location/trail present; stubbed unit: same key cached, target change/other booking/expiry re-fetch.
- Read-only memory audit: no leaks found — `_asap_alert_tasks` bounded (≤5 min/job, removed on done); push tasks fire-and-forget; all other httpx clients are `async with` (closed); no unbounded module caches. Heavy-but-bounded admin endpoints load full docs (`to_list(1000/2000/10000)` in analytics/cancel stats) — only admin use. Per-request AsyncClient (+TLS setup) on every tracking poll was the hottest churn → fixed.
- Finding: preview `GOOGLE_MAPS_API_KEY` starts with Cyrillic "А" (U+0410) instead of Latin "A" → Google rejects it (ETA falls back to haversine). Check production key is pure ASCII (Google key prefix starts with Latin "A").
- Tier: user to raise in Deployment Panel/Manage Publishes → Resources (no rebuild, ~2 min). Recommend Launch (tier_1) minimum, Grow (tier_2) for public launch; exact RAM per tier not documented (support).
- Email (Resend): secrets `RESEND_API_KEY` (+ optional `EMAIL_FROM`, default noreply@cargoone.co.uk); domain cargoone.co.uk must be verified in Resend; redeploy after change; verify via forgot-password email + Resend → Emails log (`email_log` collection status=sent).
- Stripe live-switch CHECKLIST (do at launch, not now): backend `STRIPE_API_KEY`=live secret key, `STRIPE_PUBLISHABLE_KEY`=live publishable key, `STRIPE_WEBHOOK_SECRET`=live whsec; create live webhook endpoint `https://cargoone.co.uk/api/webhook/stripe` (events: checkout.session.completed, checkout.session.expired, checkout.session.async_payment_failed, payment_intent.succeeded, payment_intent.payment_failed); Customer app `EXPO_PUBLIC_STRIPE_PK`=pk_live in apps/customer/.env → requires new release/TestFlight build (inlined at bundle time); web has no publishable key (server-side Checkout); Driver app no Stripe; no Connect usage; Apple Pay merchant `merchant.co.uk.cargoone` certificate valid in Stripe live; verify with a small real payment + refund and Stripe webhook deliveries = 200.

## Customer app password reset fix (2026-10-12, user-approved core edit)
- core `auth.ts` `requestPasswordReset` posted to non-existent `/auth/request-password-reset` (404) → now `/auth/forgot-password` (`{ email }`, auth:false). Only Customer PasswordReset.tsx uses it (Driver uses DriverAPI.requestPasswordReset). PasswordReset PageHeader now has `onBack={() => navigation.goBack()}`.
- Verified preview: old path 404; forgot-password 200 `{ok:true}` + token issued; email_log row written (status `skipped` — preview has no RESEND_API_KEY; prod key invalid per RCA → emails won't send until key fixed); reset-password 200 → login with new password 200; token reuse 403; web `/auth/reset?token=…` renders form. Email link = `${APP_BASE_URL or https://cargoone.co.uk}/auth/reset?token=…` (web serves both /auth/reset and /auth/reset-password). testcustomer password restored. tsc pass.

## LOCKED Customer baseline: `customer-r71-19-golden` (2026-10-12, user-created on Mac; also tagged in agent env)
- Commit `8381319`. Supersedes `customer-r71-18-deposit-golden` (`bd29359`), kept as previous rollback.
- iPhone-verified: ASAP live screen (all stages, resume, Message driver), delivered → Past + "Delivered" + no cancel/refund, Leave a review in app, password reset (back button, email received, reset link, login with new password).
- Production: new `RESEND_API_KEY` works (welcome email received); server tier upgraded to Launch (2 GB); `GOOGLE_MAPS_API_KEY` fixed (plain ASCII "A").

## PRE-LAUNCH LIST (open)
- [ ] Switch Stripe to live — follow the "Stripe live-switch CHECKLIST" recorded above (backend secrets, live webhook endpoint, Customer app `EXPO_PUBLIC_STRIPE_PK` + new build, Apple Pay cert, verify with real payment + refund).
- [ ] Restrict CORS to `https://cargoone.co.uk` (currently `*`).
- [x] TestFlight builds for Customer + Driver via Xcode Archive — 1.0.0 (1) uploaded 13 Oct 2026.
- [ ] Raise iOS deployment target to 15.1 for BOTH apps (App Store Connect warning: currently 13.4 on the app target; Pods already 15.0 via Podfile.properties.json; Apple minimum iOS 15 from April 2027; Expo SDK 51 supports 15.1). Set in Xcode target → General → Minimum Deployments (ios/ is gitignored) and keep `ios.deploymentTarget` in Podfile.properties.json/plugin in sync.
- [x] (code done, pending Customer build 4) Customer app, Post Job pricing step: when `/quote/estimate` fails with `vehicle_capacity_exceeded` (or volume/weight over limits), show "This load is too large for our vehicles. Check your dimensions are in metres (e.g. 1.2 × 1.0 × 1.0)." Display only; no change to quote or pricing logic. Bundle with the iOS 15.1 / Stripe-live final build.
- [ ] Backend: stop httpx INFO logs printing the Google Maps API key.
- [x] (code done, pending Customer build 4 / Driver build 3) In-app account deletion: core deleteAccount → POST /auth/me/delete; Driver DeleteAccount screen + Settings row.
- [ ] Immediately BEFORE the Stripe live switch — One-off test data archive: move all pre-launch jobs, bookings, bids, messages, reviews, payment_transactions and driver_cancellations created before a cut-off date into archive_* collections (restorable, no hard delete), so revenue, job counts, driver earnings and ratings start at zero at launch. Keep real driver applicants. Report/dry-run first, plan approved before any code.

## iOS release / TestFlight (2026-10-13)
- App Store Connect records: "CargoOne" (`co.uk.cargoone.customer`) and "CargoOne Driver" (`co.uk.cargoone.driver`), team `76XPJG3C72`.
- First TestFlight builds uploaded 13 Oct 2026 via Xcode Archive: both apps 1.0.0 (1). EVERY future upload needs a higher Build number (CURRENT_PROJECT_VERSION) for the same version.
- ITMS-90482 (bitcode in MapboxCoreMaps / MapboxCommon / MapboxMobileEvents): permanent fix = Podfile `post_install` step "CargoOne strip bitcode" (strips `__LLVM` in place from every `Pods/**/ios-arm64/*.framework` binary via `xcrun bitcode_strip -r`; temp file in system tmp, nothing extra left in Pods; simulator slices untouched).
  - `ios/` is gitignored, so the step reaches the Mac via `mobile/plugins/withCargoOneiOSFixes.js` (`ensurePodfileBitcodeStrip`, runs on expo prebuild) and the tracked one-off patcher `mobile/scripts/apply-ios-bitcode-strip.js` (idempotent).
  - Mac, once per clone: `cd mobile && node scripts/apply-ios-bitcode-strip.js customer` (Cargo-one) / `... driver` (Cargo-one-driver-build), then `cd apps/<app>/ios && pod install` (Driver: `bundle exec pod install`). Look for "[CargoOne] stripped bitcode: …" lines.
  - Until that is done on a clone, run the manual `xcrun bitcode_strip -r` on the ios-arm64 Mapbox slices before archiving.

## 2026-06 — TestFlight round 1 fixes (build 2)
- Driver notified on customer cancel (paid + unpaid paths): `_notify_driver_customer_cancel` (one-time, flag `bookings.driver_cancel_notified_at`), called from `/customer/bookings/{id}/cancel` (unpaid) and in `finally` of `/customer/bookings/{id}/cancel-and-refund` route wrapper. Refund/fee code untouched.
- `_reject_if_cancelled`: driver `POST /bookings/{id}/status` and `/bookings/{id}/pod` → 409 on customer-cancelled bookings. `/driver/dashboard` drops `cancelled_at` bookings.
- Driver app: cancelled_at ⇒ shown as Cancelled (banner, no step/POD/cancel), 15s poll on detail, My Jobs refresh on focus. Driver web: same display normalisation (BookingDetail + MyJobs).
- Customer app AddressAutocomplete: safe-area insets in Modal; "not configured" note only after a real manual response; manual/no-coords addresses geocoded via expo-location (iOS CLGeocoder), save blocked if not found.
- Customer ASAP summary reads distance/time from `pricing_snapshot.inputs` fallback.
- Still pending: iOS deployment target 15.1, Stripe Live, CORS lock.
- ASAP live tracking (build 2): `GET /tracking/{id}` falls back to the assigned driver's Live Mode heartbeat (`live_lat/lng`, ≤120s) when `last_location` is missing/stale, active bookings only; trail/ETA cache unchanged. Driver app: `AsapTrackingBridge` (lazy-loaded after login, like PushBridge) replaces the BookingDetail-only watch; checks `/bookings/mine` on login/foreground/navigation (≥20s gap), 30s re-check only while an active paid ASAP booking exists; foreground When-In-Use watch, same 30m/45s throttle.

### Post-launch list
- Background driver tracking (Always location) — after launch prep.
- Customer map: driver pin always drawn above the A/B markers.
- Build 3 (pending Save to GitHub): PostJob (fixed/bid) keeps last successful distance/time (`routeInfo`) across failed /quote/estimate calls, cleared on address change; one 2s retry when none; "Couldn't calculate distance, tap to retry". AddressAutocomplete.pickSuggestion resets lat/lng to 0 on pick. Root cause: 422 PricingError (e.g. volume_too_large 125 m³) nulled quote → silent "—". ASAP and backend untouched. Open: httpx logs full Google API key in prod (user declined backend change for now).
- Admin "Delete user" (2026-06): `DELETE /admin/users/{id}` (admin only; 403 admin/self; 409 via `_active_booking_for` = unfinished booking either side excluding cancelled_at/deleted_at, or assigned accepted/confirmed job). Reuses `_anonymise_user` (extracted verbatim from `/auth/me/delete`, which now has the same 409 guard). Soft-deletes customer's posted/accepted jobs without booking; pending bids → withdrawn. Users list `include_deleted`; missing-phone list/nudge + admin stats user counts exclude deleted; approve/request-changes 409 on deleted. Web Users.jsx: Delete user + Show deleted.
- One-off prod test clean-up (abdulbasit2016diesel@gmail.com: 2 bookings + 2 jobs) ran and account deleted; temporary route + button removed. Audit record kept in `admin_oneoff_runs` (`test_cleanup_abdulbasit_2026_08_02`).
- App builds (Customer 4 / Driver 3), code only: Driver Register (role driver, phone required, same validator as backend, T&C/Privacy links, lands on Home pending-approval) + ForgotPassword (core requestPasswordReset); Driver DeleteAccount; core api.ts keeps `{code,message}` 422 details as ApiError.code/message; PostJob "load too large" note for vehicle_capacity_exceeded/weight_too_large/volume_too_large/too_many_items; app.json withCargoOneiOSFixes `deploymentTarget: "15.1"` (plugin now sets Podfile.properties + pbxproj IPHONEOS_DEPLOYMENT_TARGET on prebuild); customer expo-location Always keys disabled (false) + no background mode.

## Oct 2026 — Analytics removal
- Removed PostHog from frontend/public/index.html (no analytics/session recording).
- Cookie & Privacy policies (Settings.jsx LEGAL, used by /cookies /privacy) now state essential cookies only.
- Terms: "We keep a cancellation fee (currently 20% of the booking fee, ...)" (admin setting).
- CookieBanner is now a simple essential-only notice (Got it + Cookie Policy link, key cargoone.cookie_notice.v2).
- Open: emergent-main.js (preview console/network logger) still in index.html; Cloudflare Insights beacon injected at edge (not in repo).
- Added Cloudflare cookie-free visit statistics sentence to Privacy (s.7) and Cookie Policy. emergent-main.js kept by user decision.
- Driver app Documents.tsx: in-app photo upload (camera/library, q0.5, data:image/jpeg prefix) via DriverAPI.submitDoc; Upload/Replace/Resubmit labels; per-doc uploading/success/error; Submit for review (resubmitVerification) when status=changes_requested. Typecheck clean.
- Customer app.json owner/slug/EAS projectId set for push; Driver AsapTrackingBridge scheduled-booking fallback (travelling/arrived/collected/on_route, ASAP priority); Bids reviews modal SafeAreaProvider; Driver camera/photos permission wording updated.
- Round 3: customer cancel blocked (409) at collected/on_route + UI notices (app/web); /driver/dashboard counts delivered/pod_uploaded/completed; customer-facing total_jobs & verified_driver computed on read from finished bookings (_finished_job_counts); bids driver_name/driver_photo; driver photo avatars; Dispatch.tsx Your driver card (components/DriverCard.tsx); customer "Before you accept" -> "Vehicle".
- Round 3 final: API status "cancelled" view for customer-cancelled bookings (status_before_cancel); driver cancel withdraws bid, accept_bid 409 on non-pending/blocked; POST /driver/jobs/{id}/release (blocks if payment_transactions <30min); driver cancel 409 at collected/on_route + Report a problem (support_issue, admin email, customer notice, admin Needs attention); account deletion cleanup + deleted_by; driver app ReasonSheet cancel modal, customer photo, vehicle names; customer web Cancel job/Cancel booking dialog; cancelled_by_driver label.
- Report-a-problem follow-up: ADMIN_ALERT_EMAILS (default admin@cargoone.co.uk) full-detail alert email; _spawn() strong refs for push tasks + Expo non-ok logging; admin support-issues endpoints (list/count/resolve), SupportIssuePanel, Needs attention filter, Jobs badge, Dashboard count.
- Customer app cancel safety: confirmCancelBooking (preview figures, Keep booking default) on Dispatch + BookingDetail; Dispatch cancel disabled 2s after open/focus/foreground/phase change; driver card + Message driver moved below Cancel.
- Admin handover: /admin/bookings/{id}/handover/{repost,assign,candidates} (reuses paid reassignment; admin_handover_log); customer cancel 409 while booking.handover set; driver app/web handover banners + BookingDetail handover card; admin cancel /admin/bookings/{id}/cancel (+cancel-preview, Stripe in_progress reconcile, minus_fee partial via _admin_refund amount; admin_booking_actions); admin bookings enrichment + refund state; Live Mode reason messages (busy_job_id).
- Admin refund: native PI fallback (stripe_payment_intent_id) in _admin_refund + reconcile; txn audit keyed by _id; POST /admin/bookings/{id}/retry-refund (cancelled+failed only); customer refund push on success (email unchanged); Retry refund button.

## LOCK — Golden pre-launch baseline
- Commit 8d5201e on main, tagged v1.0.0-golden. All features tested and LOCKED.
- NO code changes unless the user explicitly asks for a specific change.
- Never touch ASAP dispatch, quotes, pricing, cancel/refund, Stripe or notifications without explicit user approval.
- Contact numbers: placeholders replaced with 07983 299049 (Contact.jsx office+emergency, TrustSafety.jsx). ADMIN_ALERT_EMAILS=admin@cargoone.co.uk confirmed. Lock remains.
- Security tidy-up: CORS default + .env = https://cargoone.co.uk,https://www.cargoone.co.uk; httpx/httpcore loggers WARNING; repo key scan clean. Lock remains.
- TEMP test-data cleanup tool: services/test_data_cleanup.py + GET /admin/test-data-cleanup/dry-run, POST .../execute (confirm "ARCHIVE TEST DATA"), page /admin/test-data-cleanup. NOT executed. Remove after real run.
- TEMP test-data cleanup tool REMOVED (routes, service, page, route). archive_* collections and admin_oneoff_runs left in DB. Lock remains.
- Driver app Profile.tsx: profile photo upload (camera FAB -> image picker -> DriverAPI.submitDoc profile_photo -> refresh).
- Native PaymentSheet: Stripe customer stored per mode (stripe_customer_id_live when sk_live_, else stripe_customer_id).

## LOCK — v1.0.0-launch
- Tag v1.0.0-launch at commit 5fb2e22 (Stripe LIVE, Customer iOS build 10, Driver iOS build 11).
- Make NO code changes unless the user explicitly asks. Supersedes v1.0.0-golden lock (same rules still apply: never touch ASAP dispatch, quotes, pricing, cancel/refund, Stripe or notifications without explicit approval).
- SEO service landing pages: data/seo.js (12 services), pages/marketing/ServiceLanding.jsx at /services/:slug (FAQPage+Breadcrumb JSON-LD), App.js route, sitemap +12 URLs, Services.jsx "Browse all services" list.

## SEO Phase 1 — Service landing pages (Jun 2026)
- /services/{slug} for 12 services: data in frontend/src/data/seo.js, template in pages/marketing/ServiceLanding.jsx (FAQPage + BreadcrumbList JSON-LD), App.js route, sitemap.xml URLs, Services.jsx "Browse all services" list.
- Vehicle names aligned with the platform VEHICLE_SEED list; unverifiable claims softened. Breadcrumb aligned with hero.
- Tested: iteration_r71_service_landing_seo.json (12/12 pass). Not deployed.
- Known site-wide copy conflicts (outside the service pages, untouched): /services "From £5", stat tiles; homepage 4.9★ rating.
## SEO Phase 0 — BUILT (Jun 2026, not deployed)
- frontend/scripts/prerender.mjs (postbuild, Node only, no browser, fail-safe with exit 0): writes build/<route>.html + build/<route>/index.html for 11 marketing routes + 12 service pages (head tags data-prerender + static <main>), and build/sitemap.xml (24 URLs). build/index.html (home + portal fallback) is untouched.
- SEO.jsx: jsonLd prop; always Organization JSON-LD on marketing paths (skipped for /auth,/settings,/customer,/driver,/admin); removes [data-prerender] on mount.
- seo.js: MARKETING_ROUTES (mirrors page SEO props by hand, keep in sync), serviceSeo, serviceJsonLd, ORGANIZATION_JSONLD.
- Vehicle pages (car-transport, vehicle-recovery, motorbike-transport): 24/7 ASAP recovery block + real recovery vehicle list.
- public/llms.txt added.
- User rule: do NOT change existing claims/copy on existing pages.
- Open: Cloudflare must serve /services/x from services/x.html with no trailing-slash redirect. Verify after deploy with curl -I.
- Older issue, not fixed: header sticky broken by overflow-x:hidden on html/body/#root (index.css). Likely cause of the iOS "blank band". Fix would be global (overflow-x:clip) and needs approval.
- Tests: iteration_r72_recovery247_seo_prerender.json (all pass).

## Booking-type pages (Jun 2026, not deployed)
- /how-it-works/{bid-jobs,fixed-price-jobs,asap-transport,asap-recovery}: BOOKING_TYPES in seo.js, template pages/marketing/BookingTypeLanding.jsx, route in App.js, "Ways to book" section added at the bottom of HowItWorks.jsx, public/sitemap.xml + prerender list (27 pages).
- Copy matches the code: booking fee by Stripe, driver's price paid on delivery; ASAP = nearby drivers alerted first, the search widens, first to accept wins; cancel free before acceptance, fee (currently 20% of the booking fee) after, no in-app cancel once collected.
- KNOWN MISMATCH (user will fix separately): Terms section 5 says cancel "up until delivery", but the app blocks cancel once collected.
- Tests: iteration_r73_booking_type_pages.json (all pass).

## Terms section 5 update (23 Oct 2026)
- In pages/Settings.jsx LEGAL_CONTENT.terms, replaced ONLY the "up until delivery" sentence with the user's sentence. Last updated changed to 23 October 2026. The Terms/app mismatch is resolved.
- Pending: Task 1 (user will upload their own recovery truck photo for /how-it-works/asap-recovery and /services/vehicle-recovery; do NOT use Unsplash). Task 3 (driver recruitment pages: /drivers/{van-drivers,self-employed,car-transporters,recovery-trucks,hgv} and /drivers/jobs/{20 cities}): waiting for the user's full spec.

## Driver recruitment pages + recovery photo (23 Oct 2026, not deployed)
- New template pages/marketing/DriverLanding.jsx (DriverTypeLanding, DriverCityLanding). Routes /drivers/:slug and /drivers/jobs/:city. Data in seo.js: DRIVER_TYPES (5), DRIVER_CITIES (20), DRIVER_WORK_FLOW, DRIVER_DOCUMENTS (matches backend REQUIRED_DOC_TYPES), DRIVER_PAY_STEPS, DRIVER_PAY_LINE (the user's exact wording).
- Drivers.jsx: only a bottom "Driver work by type and city" section added. Sitemap and prerender now cover 52 pages (build sitemap has 53 URLs).
- Recovery hero: public/images/recovery-truck-hero.webp (user's own photo, Range Rover badges blurred at user request, 1536x1024, 152 KB) via heroImage on vehicle-recovery, asap-recovery and drivers/recovery-trucks. SEO.jsx turns relative og:image paths into absolute URLs.
- Tests: iteration_r74_driver_recruitment_pages.json (100%).

## Local SEO Wave 1 (24 Oct 2026, not deployed)
- /couriers (index), /couriers/{city} (10 hubs), /services/{service}/{city} (120 pages). Template: pages/marketing/LocalLanding.jsx. Data in seo.js: LOCAL_CITIES (local details by area type; cleanAir only for London, Birmingham, Glasgow, Newcastle, Sheffield and Bristol, with official links; none for Manchester, Leeds, Liverpool and Nottingham), ROUTE_ROADS, SERVICE_LOCAL (the area type each service uses + its lead sentence), localService(), serviceCitySeo(), cityHubSeo(), cityHubFaqs().
- ServiceLanding: bottom "In your city" list added. DriverLanding city pages: link to /couriers/{city} for the 10 cities.
- Prerender 183 pages (static <main> includes <a> links); build sitemap has 184 URLs.
- KNOWN, NOT FIXED (existing pages): IMG.heroServices (Unsplash photo-1494412574745) returns 404, so the /services hero is black. New hubs use IMG.heroHow.
- Tests: iteration_r75_local_seo_wave1.json (100%). Fixed after: routes wrap on mobile, area chips rotate per service, Braehead name, prerender anchors.

## Hero image fixes (24 Oct 2026, not deployed)
- images.js: heroServices is now /images/services-hero-van.webp (self-hosted crop of Unsplash photo-1694802180731). heroHow is now /images/how-it-works-hero-boxes.webp (crop of Unsplash photo-1624137527136). Both under the Unsplash Licence, unbranded. heroHow is also used on bid-jobs, /couriers and the hubs.
- prerender.mjs now writes og:image/twitter:image (loads images.js too); MARKETING_ROUTES have `img` keys.
- Route rows on service x city pages now line up under the link text.
- Tests: iteration_r76_hero_images_local_seo_retest.json (100%).
- 24 Oct 2026: /images/services-hero-van.webp replaced with the user's AI-generated van photo, as APPROVED by the user. It's an AI-extended scene (badge and plate removed or blurred), cropped 1920x1179, 100 KB. It's used only on /services and /how-it-works/fixed-price-jobs; no code changes.
- 24 Oct 2026: heroHow reverted to the original Unsplash photo-1580674285054 (/how-it-works only, as before). New key heroSeoBoxes (/images/how-it-works-hero-boxes.webp) is used by /couriers, the city hubs, Bid Jobs and as the service x city fallback. Stray m_*.jpg files deleted from the repo root.
- 24 Oct 2026: /images/how-it-works-hero-boxes.webp (heroSeoBoxes) replaced with the user's AI-generated 'van full of boxes' image (1170x732, 60 KB). Used on the SEO pages only.
- 27 Oct 2026: Android setup done. google-services.json for both apps (no longer gitignored), app.json android versionCode 1 + googleServicesFile, eas.json production profile (aab, android autoIncrement, appVersionSource local); customer eas.json created. Mobile code untouched.
- Android fix (customer): react-native.config.js turns off react-native-passkey on Android only (iOS still links the podspec). Passkeys.tsx hides 'Add a passkey' on Android and shows a friendly message instead. The Gradle resolutionStrategy plugin approach was dropped and never committed.
- Android fix (customer): react-native-svg pinned to 15.2.0 (the SDK 51 version). yarn install synced yarn.lock, which also added the driver's already-declared signature-canvas/webview entries. expo install --check flags @stripe/stripe-react-native 0.38.6 (expected 0.37.2) and expo-image-picker 15.0.7 (expected ~15.1.0); both left unchanged.
- Android targetSdk 36 (compileSdk 35 / build tools 35.0.0, because AGP 8.2.1 on SDK 51 can't compile against 36) set via expo-build-properties ~0.12.5 in both apps. Edge-to-edge handled: PAGE_EDGES in ui.tsx adds the bottom safe-area on Android only, also used by driver LiveMode.

## 2026-06 Android Kotlin fix (compileSdk 35)
- Added patchExpoModulesCorePermissions to mobile/scripts/apply-node-modules-fixes.js: PermissionsService.kt `requestedPermissions` -> `(requestedPermissions ?: emptyArray<String>())`. Idempotent. No other Kotlin compile hits found (webview Java usage listed only).

## 2026-06 SEO Phase 3 · Batch 1 (West Midlands & Staffordshire) — preview only, not deployed
- New data appended to seo.js: LOCAL_PLACES (10), PLACE_SERVICE_PAIRS (70), PLACE_DRIVER_CITIES (8; coventry & stoke driver pages pre-existed so skipped).
- New components: pages/marketing/LocalPlaces.jsx (PlaceHub, PlaceService), DriverPlaces.jsx (PlaceDriverJobs). Static per-slug routes added in App.js (static beats existing :param routes).
- prerender.mjs: additive block. 88 new URLs; sitemap 184 -> 272. QA script: /app/memory/seo_qa.mjs (compare vs git HEAD baseline).
- Lock approach: no existing arrays/entries/components edited; new places do NOT appear in existing /couriers index or /drivers page.

## Batch 2 (national services) — preview only
- EXTRA_SERVICE_PAGES (19) separate from SERVICE_PAGES (so /services index + Wave1 hubs unchanged). New ExtraServiceLanding.jsx; static routes per slug.
- non-runner-car-transport + van-transport x 20 cities (10 Wave1 + 10 B1) = 40 pages via PLACE_SERVICE_PAIRS. B1 hubs now list these 2 too.
- Totals vs pre-Phase3 (0722fc2): 147 new URLs, sitemap 184 -> 331, 0 existing changed.

## Batch 3 (big UK cities) — preview only
- 14 places added to LOCAL_PLACES with B3_SERVICES (5). Driver pages for 7 (hull, portsmouth, oxford, plymouth, swansea, milton-keynes, aberdeen); others pre-existed.
- van-transport heroImage -> /images/van-road-hero.webp (user-supplied). Hubs link to existing /drivers/jobs pages too.
- Totals vs 0722fc2: 238 new URLs, sitemap 184 -> 422, 0 existing changed.

## Batch 3 fix + Batch 4 (London boroughs) — preview only
- B3 nearby lists: Birmingham only on Leicester/Oxford/MK; others list genuinely nearby cities.
- LONDON_BOROUGHS (15) + /couriers/london/areas. New LondonBoroughs.jsx (BoroughHub, LondonAreas). Existing London hub/CityHub untouched (no links to boroughs; sitemap covers discovery).
- Totals vs 0722fc2: 254 new URLs, sitemap 184 -> 438, 0 existing changed.

## Batch 5 (guides) + final QA — preview only, NOT deployed
- /guides + 12 guides (960-1007 words each, Article+FAQPage+Breadcrumb). New Guides.jsx. GUIDES built from GUIDES_BASE + GUIDE_MORE + GUIDE_FINAL + GUIDE_SUMMARY + GUIDE_LAST_FAQS.
- Borough TfL links (Congestion Charge: lambeth/southwark/islington; tunnels: tower-hamlets). No pound amounts.
- New pages: title<=60 / desc<=155 via fit() fallbacks (placeHubSeo, placeServiceSeo, boroughSeo, extraServiceSeo).
- FINAL: 267 new URLs (B1 88, B2 59, B3 91, B4 16, B5 13); sitemap 184 -> 451. Prod build OK; every new URL has route.html + route/index.html. 0 existing pages changed.
- QA script: node /app/memory/seo_qa.mjs frontend <baseline frontend dir from git archive 0722fc2>.

## SEO Phase 4 (remaining UK cities) — preview only, NOT deployed (2026-06)
- 43 places appended to LOCAL_PLACES via p4() helper (P4_NORTH_WEST, P4_YORKSHIRE_NE, P4_EAST, P4_SOUTH, P4_NATIONS); 7 services each; driver pages for 42 (Belfast driver page pre-existed).
- New optional nearbyTowns field -> "Towns we cover nearby" block in LocalPlaces.jsx (conditional) + 1 prerender line; placeNearbyTowns() links towns that have their own hub.
- Nearby routes limited to hubs that have all 7 service pages (Phase 3 Batch 3 cities only have 5) to avoid broken links.
- Totals: 386 new URLs; sitemap 451 -> 837. Baseline for byte-identical check: git archive of Phase 3 commit 2059d06.

## SEO: ASAP live dispatch hub (2026-06, additive only, preview only, NOT deployed)
- New: /asap, /asap/live-tracking, /asap/recovery, /asap/recovery/{london,birmingham,manchester,leeds,glasgow,liverpool,newcastle,sheffield,bristol,nottingham,stoke-on-trent,preston} (15 pages).
- Files: NEW `frontend/src/pages/marketing/AsapPages.jsx`; lines appended only to `src/data/seo.js` (+372), `scripts/prerender.mjs` (+5), `src/App.js` (+3), `public/llms.txt` (+16 "ASAP live dispatch and ASAP Recovery" section).
- QA (`/app/memory/seo_qa.mjs` vs baseline): 0 existing pages changed, sitemap 837 → 852, no dup titles/H1/descriptions, no broken links, no £, titles ≤60, descriptions ≤155, Service/Article + FAQPage + BreadcrumbList, self-canonical.
- Privacy note on live tracking OMITTED (code doesn't clearly confirm "job only": driver location is also shared while online in Live Mode; booking trail stays viewable by customer/driver/admin after delivery).
- Linked only from new pages, sitemap and llms.txt (no existing page changes).

## Android customer start-up crash fix (2026-06, mobile build config only)
- Root cause: duplicate React / React Native copies (nested under lucide-react-native/node_modules) → two BatchedBridge instances → "AppRegistry.runApplication ... n = 0".
- Fix: NEW `mobile/apps/customer/metro.config.js` (expo getDefaultConfig, watchFolders=[workspaceRoot], nodeModulesPaths=[app, root], resolveRequest forces react, react-native, react-native-svg, scheduler, @react-native/* to resolve from apps/customer/index.ts).
- Verified (container, --no-bytecode since hermesc is x86-only on ARM container): Android bundle MessageQueue.js 3→1, react/index.js 3→1, lucide nested react-native/react 0. iOS export succeeds.
- NOTE: `mobile/yarn.lock` has a pre-existing uncommitted change (not from this task) — user to decide.

## Stats update + GA4 with consent (2026-06, preview only, NOT deployed)
- Home STATS → 24/7 Customer Support / 100% Commitment / 1st Priority: You / UK-Wide Service Coverage (with sub-lines); trust strip "Book 24/7"; Services coverage → 24/7, UK-Wide, 4 Ways to book, 12 types.
- GA4 G-G5NKZYESDR via `src/lib/analytics.js` + `components/AnalyticsTracker.jsx`: loads gtag.js only after "Accept analytics" (key cargoone.cookie_consent.v3), Consent Mode v2 defaults denied, analytics_storage granted on accept, ads always denied; manual page_view with bare path (no query); blocked on /admin, /customer, /driver, /driver-profile, /auth, /settings; "Essential only" sets ga-disable, denies consent, clears _ga cookies. Footer "Cookie settings" reopens banner.
- Cookie Policy + Privacy Policy updated for GA. Verified in browser: 0 GA requests before consent / after Essential only; hits after accept; none on /customer.

## Jobs feed, /find-jobs and 8 item pages (2026-11-09, preview only, NOT deployed)
- Backend: GET /api/public/recent-jobs (no auth; allow-list fields category_label, service_type, pickup_town, dropoff_town, posted, is_open; filters town (case-insens exact on pickup/dropoff) + category (incl. legacy keys); limit default 12 max 30; 60s in-memory cache; skips towns containing digits). POST /api/admin/jobs/{id}/public-feed {hidden} (admin only, sets public_feed_hidden only).
- Frontend: components/marketing/RecentJobs.jsx (fallback to UK-wide if <3; renders nothing if UK-wide <3 or error) placed above FAQ on /services/:slug/:city, /couriers/:city, /drivers/jobs/:city and the 8 new item pages. New /find-jobs page (FindJobs.jsx) with town filter, DRIVER_WORK_FLOW, DRIVER_CITIES links, 4 FAQs, CTA + app buttons; footer Drivers column "Find jobs". Admin Jobs row toggle "Hide from / Show on public feed".
- 8 EXTRA_SERVICE_PAGES appended (sofa, piano, appliance, bike, gym, hot tub, bed/mattress, wardrobe/flat-pack) with optional `guide` + `recentJobs` (conditional render keeps old pages identical). Privacy: "Public job listings" paragraph in section 3.
- QA: 0 existing prerendered pages changed; sitemap 852 → 861.

## Transport directory (2026-11-11, preview only, NOT deployed)
- New /transport-directory (TransportDirectory.jsx + DirectorySearch.jsx combobox, data/directory.js A-Z 65 entries + searchDirectory), /services/large-item-courier (EXTRA entry; extraServiceSeo now honours optional title/description overrides), /guides/furniture-store-and-flat-pack-delivery (GUIDES_BASE + GUIDE_MORE + GUIDE_SUMMARY + GUIDE_FINAL entries).
- Footer Services column "Transport directory"; /services page end line link. prerender adds A-Z lists from directory.js. llms.txt sections added. seo_qa.mjs now also copies src/data/directory.js.
- QA: only /guides index changed (lists new guide); sitemap 861 → 864; owner-specified titles >60 / directory description 199 chars kept as given.
- No ?category= on post-job links (public link is /auth/register?role=customer; Dashboard ids differ).

## Real app-store links + official badges (2026-11-12, preview only, NOT deployed)
- AppStoreButtons.jsx: `app` prop (customer default | driver); official Apple black badge (developer.apple.com US-UK SVG) at public/images/badges/download-on-the-app-store-black.svg; PLAY_CUSTOMER/PLAY_DRIVER/PLAY_LIVE=false constants; while false shows grey "Android app coming soon" pill (no link); official Google Play PNG saved for later at public/images/badges/get-it-on-google-play-en.png.
- FindJobs uses app="driver". ASAP_APP_LINKS now only the customer iOS link. 0 occurrences of old placeholder links. Only /asap, /asap/live-tracking, /asap/recovery static HTML changed.

## GA4 conversion events (2026-11-12, preview only, NOT deployed)
- analytics.js trackConversion(name, params): only sign_up {method,role} / job_posted {booking_type}; consent-gated; fixed page_location (/auth/register, /customer/post-job); on signed-in paths GA re-disabled via functions queued in window.dataLayer (cold load keeps GA disabled during init → no automatic history page_view leaking /customer/job/<uuid>). AnalyticsTracker disables GA immediately on non-trackable routes (closes 300ms form_start window).
- Call sites: Register.jsx after register(); PostJob.jsx after POST /jobs. Settings.jsx privacy+cookie wording updated, both dated 12 November 2026.
- Verified by testing agent (iteration_r77/r78/r79): essential → 0 GA requests; sign_up/job_posted exact params; no portal page_view (warm + cold). Test accounts/jobs deleted.
- Owner TODO: GA4 Admin > Data stream > Enhanced measurement: turn off "Page changes based on browser history events" (duplicate public page_view, pre-existing).

## Admin drivers organiser (2026-11-12, preview only, NOT deployed)
- Backend (server.py, placed before /admin/drivers/{driver_id} to avoid route shadowing): GET /api/admin/drivers/overview (2 aggregates + 1 find, no base64; display-only stage no_documents/in_progress/ready_to_review/changes_requested/approved/suspended; vehicles from driver_vehicles via vehicle_group() keyword map + users.admin_vehicle_tags), POST /api/admin/drivers/{id}/vehicle-tags (allow-list, sets only admin_vehicle_tags). admin_driver_detail user dict now also returns admin_vehicle_tags.
- Frontend: admin/Drivers.jsx (stage tabs w/ counts, default Ready to review; vehicle chips incl. Not set; search incl. town/postcode area; info line on card; summary strip; client CSV export with BOM/CRLF + formula-injection guard); components/ui-portal/AdminVehicleTags.jsx; DriverDetail.jsx +2 lines.
- Mapping gaps to confirm with owner: swb_van, curtain_side, 18_tonne, hiab_crane, refrigerated -> "other".
- Tested: iteration_r80 (all pass after detail-tags fix).

- 2026-06: Admin drivers organiser mapping: swb_van→Small van; 18_tonne, curtain_side→HGV (hiab_crane/refrigerated/other stay Other). backend/server.py _VEHICLE_GROUP_KEYWORDS only.

- 2026-06: Admin delete allows cancelled jobs (helper _is_inactive_booking_status/_deletable_booking); /admin/stats excludes test accounts (is_test or @example.com/.org/@test.com), include_test param; POST /admin/users/{id}/test-flag; dashboard note+toggle; Users modal "Mark as test account".

- 2026-06: Admin Jobs organiser: GET /admin/jobs/overview (stage, booking_type, bids_count, booking, is_test, waiting_hours), stage tabs/chips/search/meta line/summary/CSV in admin Jobs.jsx (+AdminJobsOrganiser.jsx); rebooks card follows Include test data.

- 2026-06: Quote-first flow: public /get-quote + /get-quote/asap (GetQuote.jsx, QuoteAccountStep.jsx), PostJob/AsapRequest guest props (no prices for guests; after login return to summary, user presses existing Post Job / Confirm & pay). Marketing customer CTAs -> /get-quote (ASAP -> /get-quote/asap[?mode=recovery]). noindex, not in sitemap. Known: preview STRIPE_API_KEY is pk_test (ASAP deposit 500 on preview).

- 2026-06: Removed auto-activation in _recompute_documents_verified; added POST /admin/users/{id}/hold (active driver -> pending, history entry, no push/email) + DriverDetail button.

- 2026-06: Users list bulk test flag (POST /admin/users/test-flag-bulk, max 200, shared _set_test_flag), TEST pill (is_test_account in /admin/users), Hide test toggle, CSV. Drivers overview: admin_vehicle_tags override app groups (app_vehicles returned) + "Vehicle set by admin" note.

- 2026-06: Driver app (Android update): Settings platform/version from Platform+expo-constants, WhatsApp/Rate (store)/Feedback/Share rows; BookingDetail Navigate to pickup/drop-off (src/lib/navigate.ts, Linking only, hidden on terminal/cancelled). Copy location skipped (no clipboard module).

- 2026-11: IndexNow key file + scripts/indexnow.mjs (postbuild, INDEXNOW_ENABLED=true, INDEXNOW_DRY_RUN) ; /about and /faq titles lengthened.
- 2026-11: Sign-up protection (services/signup_guard.py): CF-Connecting-IP/XFF rate limits (3/h, 10/24h per IP, 30/10min global, signup_attempts TTL), canonical email 409, disposable block, honeypot+timing (web only), 6-digit code + link verification (email_verified, signup_source web|app), POST /jobs 403 email_unverified for unverified web customers, welcome after verification once per canonical, admin suspicious-signups preview + UI.

- 2026-11: Guides batch 1: 6 new guides in seo.js (GUIDES_BASE + GUIDE_MORE + GUIDE_FINAL); 19 guides, sitemap 870.

- 2026-11: Recovery WhatsApp block (components/marketing/RecoveryWhatsApp.jsx) top+bottom + mobile sticky bar (after cookie choice) on /services/vehicle-recovery, /services/non-runner-car-transport, /how-it-works/asap-recovery, /asap/recovery/{city}, /guides/what-to-do-if-your-car-breaks-down.

- 2026-11: IndexNow moved to backend runtime (services/indexnow.py, scheduled 30s after startup): needs INDEXNOW_ENABLED=true + non agent-env host (PRODUCTION_MODE gate removed: prod is false); sitemap hash in indexnow_state, max once/24h. Removed indexnow step from frontend postbuild.

- 2026-11: New pages /what-is-cargoone, /compare-transport-marketplaces (InfoPage.jsx helpers), service auction-car-transport (guideLink support in ExtraServiceLanding, h1 override in extraServiceSeo), guide recovery-truck-vs-car-transporter; links from /about and /faq. Sitemap 874.

- 2026-11: Wording: "Get a quote"/"Get your ASAP price now" on listed marketing pages; step card text; footer copyright + Contact address to Suite RA01, 195-197 Wood Street, London E17 3NU (no Ltd).

## 2026-11-30 — Remaining "instant" wording fixes (text only, not deployed)
- LocalPlaces.jsx / LocalLanding.jsx: buttons "Get an instant quote" → "Get a quote"; step card → "Get a price or post free" + new body.
- HowItWorks.jsx: "Get instant quotes" → "Get quotes". About.jsx: "Quotes from drivers." and "quotes from document-checked drivers".
- Remaining (locked/out of scope): seo.js intros/H1s, "vetted" in Services/About/HowItWorks meta + HowItWorks step body, customer Dashboard, Welcome, Settings share text, Home, footer tagline.

## 2026-11-30 — /business "Coming soon" labels (additions only, not deployed)
- Business.jsx: 6 "Coming soon" pills on benefit cards, note under section heading with "register your interest" → /contact?topic=business, small line under hero. +9 lines, nothing removed.

## 2026-12-01 — Google Play badges turned on (not deployed)
- AppStoreButtons.jsx: PLAY_LIVE = true (1 line). Customer badge → co.uk.cargoone.customer, driver badge → co.uk.cargoone.driver.

## 2026-12-01 — Email signature images (new files only, not deployed)
- frontend/public/email/: cargoone-logo.png (192x192), app-store-badge.png (359x120), google-play-badge.png (403x120). Not in sitemap.

## 2026-12-01 — Portal speed (not deployed)
- App.js: 44 portal/logged-in imports (customer/driver/admin pages + layouts, Settings, PasskeysSettings, DriverProfilePublic, GetQuote, PortalStub) → React.lazy + Suspense spinner. Marketing/auth eager as before.
- Main JS 2.62MB/686KB gz → 0.92MB/256KB gz; mapbox-gl now in its own lazy chunk. Prerender output identical (873 pages) except main bundle hash.
- server.py startup: background non-unique admin indexes (users, jobs, bids, bookings, documents, driver_vehicles).
- Remaining: seo.js (384KB src) still in main because App.js routes/marketing need it; admin list APIs return 1–2MB JSON (jobs/overview, drivers/overview) — payload trimming would change API output.

## 2026-12-01 — Admin documents speed (not deployed)
- GET /admin/drivers/{id} and /admin/documents/{user_id}: documents without base64, + has_file. NEW GET /admin/documents/{doc_id}/file (admin only, 404).
- GET /admin/users and /admin/users/{id}: profile_photo excluded. GET /admin/jobs list: photos excluded, photos_count added (no list page displays photos; single job endpoint unchanged).
- DriverDetail.jsx: Preview fetches file on click, spinner, in-memory cache. Approve/Reject/hold unchanged.

## 2026-12-01 — Brand identity metadata (not deployed)
- seo.js: ORGANIZATION_JSONLD full (CargoOne, address, email, contactPoint, sameAs), WEBSITE_JSONLD (runtime on "/" via SEO.jsx), SAME_AS_CARGO_ONE_FAQ on /what-is-cargoone (page + prerender body).
- MARKETING_ROUTES titles/descriptions rewritten (+ identical <SEO> props in page JSX). og:site_name CargoOne. manifest, index.html head, llms.txt (Identity section).
- Left (locked/out of scope): Home.jsx runtime title/description (old wording, overrides index.html after JS), MARKETING_ROUTES h1s, serviceSeo/bookingType titles "| Cargo One – Instant Quote", Service JSON-LD provider "Cargo One", FAQ/intro texts.
- 2026-12-02: Home.jsx SEO title/description props updated to CargoOne wording (founder-approved, invisible). index.html left as is.
- 2026-12-02: 10 new DRIVER_TYPES (7-5-tonne-lorry, heavy-recovery, low-loader, hiab, haulage, refrigerated, removals, motorcycle-couriers, caravan-towing, container-haulage) with optional seoTitle/seoDescription (CargoOne). Sitemap 884.
- 2026-12-02: Admin docs speed r3: covering doc indexes, review find_one projection, has_file=True, approve/suspend/request-changes user projections, [admin-timing] log >300ms.
- 2026-12-02: Footer socials → Facebook/Instagram/TikTok (CargoOne pages), inline TikTok SVG; sameAs + Instagram, TikTok.

## 2026-12-02 — Newsletter (not deployed)
- Subscribe: status/unsubscribe_token/consent_at, 5/hour/IP limit (newsletter_rate TTL), welcome email in background (new + re-subscribe). Startup migration adds status+token.
- GET/POST /api/newsletter/unsubscribe?token= (CSRF exempt); page /newsletter/unsubscribe (noindex, not in sitemap).
- Admin: /admin/newsletter/issues (list+counts), /preview, save draft, /{id}/test (to admin@cargoone.co.uk), /{id}/send (requires test of unchanged draft, atomic draft→sending, 409 on repeat). Individual sends paced 0.6s, newsletter_sends log.
- email.py: separate _nl_shell / _send_newsletter_email (CargoOne Team sender, reply_to admin@, List-Unsubscribe + One-Click headers). Existing templates untouched.
- UI: components/ui-portal/NewsletterComposer.jsx in Queues Newsletter tab.
- 2026-12-02: run-once startup migration newsletter_test_cleanup_2026_12 (deletes @example.com/org/net + abdulbasit2016diesel@gmail.com subscribers; marker in db.migrations). Newsletter tests skip when BASE_URL is cargoone.co.uk. NEVER run automated tests against https://cargoone.co.uk.
- 2026-12-04: Guides batch 2 (5 guides: large-item-courier-guide, washing-machine-and-appliance-delivery, how-to-transport-a-van, pallet-delivery-for-small-businesses, piano-transport-guide). Sitemap 889.
- 2026-12-04: Hero images for 10 new driver pages + 5 batch-2 guides (/public/images/driver-*-hero.webp, guide-*-hero.webp; heavy-recovery & van guide reuse existing webps). 9 are AI-generated photoreal (no logos), 4 Unsplash.
- 2026-12-04: guide-large-item-hero.webp replaced (AI photoreal, plain white van, sofa, no livery).
- 2026-12-04: guide-large-item-hero.webp v3 (brand-new white van).
- 2026-12-04: caravan-towing + container-haulage heroes replaced (new SUV + new caravan; UK port with gantry cranes).
- IMAGE RULE (founder): for any vehicle imagery ALWAYS use brand-new, current-model vehicles only (no old, rusty or worn vehicles). No logos/text/readable plates.
- 2026-12-04: Brand wording tidy: Cargo One→CargoOne (seo.js + marketing + auth/Settings/DriverProfilePublic/DestinationCard), Instant Quote→Book 24/7 titles, instant/verified→a price/a quote/document-checked, driver approval wording (Drivers.jsx + driver registration email 2 sentences).
- 2026-12-04: /drivers/hgv hero → /images/driver-hgv-hero.webp (new white HGV, AI).

## 2026-12-04 Vehicle page images (Option B)
- New heroes: car-transporter-hero.webp (car-transport + city pages, car-transporters driver, auction-car-transport, 3 car guides, Services Cars & Vehicles card), classic-car-transport-hero.webp, horsebox-hero.webp; recovery-truck-vs-car-transporter guide uses recovery-truck-hero.webp. Homepage/CATEGORY_IMAGES.vehicles untouched. Removed 17 stray root screenshots. Not deployed.
- Image rule: modern/new vehicles only; keep report screenshots out of repo.

## 2026-12-05 GA job_posted for ASAP
- AsapRequest.jsx fires trackConversion job_posted (asap / asap_recovery) after POST /jobs; whitelist extended in analytics.js; Settings cookie text updated. Tested (iteration_r84). Not deployed.
- Preview backend STRIPE_API_KEY is a pk_test_ publishable key -> deposit 500 in preview.

## 2026-12-05 Hidden media folder
- frontend/public/media/cargoone-bid-or-fixed-price.mp4 (original, 24.8 MB, 1080x1920, 61.6s) + README.txt. Not linked, not in sitemap. Not deployed.

## 2026-12-06 Services page fix
- Services.jsx: 17 wording changes, Freight card -> driver-haulage-hero.webp, Vans card -> van-road-hero.webp. Horsebox service heroImage -> horsebox-hero-v2.webp (centred). Not deployed.
- Still contains "vetted" in Services hero subtitle (not in brief).

## 2026-12-06 Sign-up email typo protection
- Confirm email + "Did you mean" hint on QuoteAccountStep and Register; EmailCodeStep "Wrong email? Change it" (no logout) + spam note; POST /api/auth/me/change-unverified-email (400/409/429 rules, same issue_code). Tested iteration_r85. Not deployed.
- UX note: change within 60s of signup hits resend rate limit (per brief).

## 2026-12-06 Sign-up polish
- Typo hint also fixes Confirm email when it matched the typo; driver code screen says "Enter it to finish setting up your account." Not deployed.

## 2026-12-06 Floating WhatsApp
- FloatingWhatsApp.jsx in MarketingLayout (after consent, hidden on phone when recovery-whatsapp-bar present, hidden on quote/auth/portal paths, GA whatsapp_float_click). Footer WhatsApp pill hidden on "/". Not deployed.

## 2026-12-07 Search-data content batch
- 6 new guides (sitemap 895). GUIDE_SEARCH appends sections/FAQs; SERVICE_SEARCH appends service FAQs + optional service.sections (rendered in ExtraServiceLanding). SERVICE_GUIDES -> "Related guides" on service pages; relatedGuides() drives guide "More guides". Not deployed.

## 2026-12-07 Footer pill back + compare links
- Footer WhatsApp pill shown on "/" again. "Compare UK transport marketplaces" link added to 2 guides, /what-is-cargoone, /how-it-works. Not deployed.

## 2026-12-08 Town page local notes
- SERVICE_CITY_LOCAL (13 keys) in seo.js; LocalNotes + withLocalFaqs in LocalPlaces.jsx used by ServiceCity (LocalLanding) and PlaceService; prerender adds section + FAQs. Not deployed.

## 2026-12-08 Heavy jobs + cm sizes
- pricing.py: low_loader vehicle (heavy_recovery rates), HEAVY_SPECIALIST_CATEGORIES >3500kg -> low_loader, 100m3 ceiling skipped for those. Web/mobile size inputs in cm (cmToM/mToCm), displays in cm. Not deployed.
- KNOWN pre-existing: POST /jobs pricing ignores dimensions_l_m (reads length_m) so posted price omits volume and 100m3 ceiling not enforced; PostJob swallows 422 quote errors; heavy cat 1841-3500kg fails 3.5t capacity; low_loader not in PostJob vehicle list.

## 2026-12-08 Saved price uses size
- server.py _job_volume_m3 (volume_m3 > dimensions_*_m > length_m) in non-ASAP job create. Test r88. ASAP branch still uses length_m (same bug, not fixed). Not deployed.

## 2026-12-08 ASAP saved price uses size
- ASAP branch of create_job now volume_m3=_job_volume_m3(data). Test r89. Not deployed.

## 2026-12-08 Four fixes + test email safety
- pricing.py _heavy_specialist_pick (volume>7.5t vol -> low_loader, >3.5t vol -> 7.5t, weight>3.5t cap*1.15 -> 7.5t). PostJob quoteError + summary vehicle from quote.vehicle.
- email.py _is_test_address: example.com/org/net (+subdomains), *.example, *.test skipped (reason test_address).
- Preview DB: 83 @cargoone.com test users renamed to @example.com; tests use @example.com.

## 2026-12-10 Driver sign-up basics
- Web driver tab: Address heading, Town/Postcode required, phone hint/placeholder; backend rejects 07700 900xxx for drivers; town/postcode required only when signup_source=web. Test r92. Not deployed.

## 2026-12-10 Guides batch (5 new)
- Added 5 guides to seo.js (GUIDES_BASE push + GUIDE_MORE + GUIDE_FINAL + SERVICE_GUIDES); Guides.jsx renders optional section `after` paragraphs. Sitemap 895 -> 900. Not deployed. Platform post drafts not posted.

## 2026-12-10 Floating Get the app button
- FloatingGetApp.jsx above WhatsApp (same hide rules); iOS->App Store, Android->Play, desktop popup with AppStoreButtons; driver app on /drivers & /find-jobs. AppStoreButtons now exports APP_STORE/PLAY_STORE. Not deployed.

## 2026-12-10 Content fixes
- 7 guide titles/descriptions, 12 sofa-delivery FAQs (16 total), driver phone example 07123 456789 (web driver block + backend driver profile-update message). Not deployed.

## 2026-12-10 Service SEO titles
- serviceSeo supports seoTitle/seoDescription; set on 13 main services. Town pages unchanged. Not deployed.

## 2026-12-11 Message approved drivers
- Admin Drivers page button + modal; /api/admin/driver-announcements/{preview,send} + GET log; services/driver_announcements.py; email.send_driver_announcement; 12h cooldown, duplicate refused; test r93 (mocked). Not deployed.

## 2026-12-11 Reject reason presets
- RejectReasonModal.jsx (REJECT_PRESETS, CHANGES_PRESETS); DriverDetail uses modal instead of window.prompt; chips in Request changes. Not deployed.

## 2026-12-11 SEO Expansion Batch 1
- 8 EXTRA_SERVICE_PAGES, parcel-delivery added to B1/B3/P4 lists, pallet-delivery on 15 places (PALLET_PLACES), 15 new places (P4_EXPANSION_1 via p4e), PLACE_LEADS parcel/pallet. Sitemap 900 -> 1170. New URLs in memory/seo_batch1_new_urls.txt. Batch 2 list pending (see prompt). Not deployed.

## 2026-12-12 /services specialist list
- Services.jsx Specialist services list (EXTRA_SERVICE_PAGES, sorted); prerender /services All services list. Not deployed.

## 2026-12-13 Bid lifecycle
- Live bid = status pending (or missing). New: replaced/withdrawn(driver_withdrew)/removed_by_admin with timestamps; display_status derived from markers (accept flow overwrites others to rejected). Endpoints: GET /api/jobs/{id}/my-bid, POST /api/bids/{id}/withdraw, POST /api/admin/bids/{id}/remove. services/bid_lifecycle.py. Test r95. Not deployed.

## 2026-12-13 2a Save 1 (backend + web) commit 88611c2
- services/job_rules.py (contact guard, limits 44t/25x5x5, specialist_info, vehicle_match, edit rules), services/job_photos.py (Emergent object storage, private, EXIF strip, wipe on delete).
- Endpoints: POST /api/job-photos, GET/POST /api/jobs/{id}/photos, GET/DELETE /api/job-photos/{id}, PATCH /api/jobs/{id}, PATCH /api/admin/jobs/{id}, GET /api/jobs/{id}/edits, GET /api/jobs/{id}/vehicle-match.
- Job fields: driver_notes, access, specialist, edited_at, edited_by_role; bid: job_changed_after_bid; collections job_photos, job_edits. New vehicle types low_loader/boat_transporter/horsebox; new admin tags.
- PENDING Save 2: Expo customer + driver app screens.

## 2026-12-13 — 2a Save 2 (commit ac2b6b5, not deployed)
- Customer app: Edit job sheet (Bid/Fixed/ASAP rules), private job photos (upload/gallery/delete), notes for drivers, 44t/25×5×5m limits, specialist note + Bid-only, "Job details changed after this bid" on Bids.
- Driver app: private photo strip, specialist/wide-load chips, notes, vehicle mismatch blocks bid, size warning, job-changed label on own bid.
- Core: authHeaders, apiUpload, JobExtrasAPI.
- Backend fixes: job photos only for drivers with status "active"; "Facebook Marketplace"/"Marketplace" allowed in contact guard; edit job wrong field types → clear 422.
- Backlog: admin edit-history view on mobile; device test of photo upload on iOS/Android builds.

## 2026-12-28 Customer follow-ups (commit 4cbf27f, not deployed)
- services/customer_followups.py: hourly loop, 09:00-20:00 UK, lock; A offers waiting (24h after first live offer), B collection close (day before, A >=12h earlier), C no offers (48h); max 2 per job; only jobs from CUSTOMER_FOLLOWUPS_START_DATE (or first-run date saved in app_settings); switch CUSTOMER_FOLLOWUPS_ENABLED.
- Routes: GET/POST /api/followups/unsubscribe, GET /api/admin/customer-followups/summary. Log: customer_followup_log.
