import React, { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import { ScrollToTop } from "@/components/ScrollToTop";
import { MarketingLayout } from "@/layouts/MarketingLayout";
const CustomerLayout = lazy(() => import("@/layouts/CustomerLayout").then((m) => ({ default: m.CustomerLayout })));

// Marketing
import Home from "@/pages/marketing/Home";
import HowItWorks from "@/pages/marketing/HowItWorks";
import Services from "@/pages/marketing/Services";
import ServiceLanding from "@/pages/marketing/ServiceLanding";
import BookingTypeLanding from "@/pages/marketing/BookingTypeLanding";
import { DriverCityLanding, DriverTypeLanding } from "@/pages/marketing/DriverLanding";
import { CityHub, CouriersIndex, ServiceCity } from "@/pages/marketing/LocalLanding";
import { PlaceHub, PlaceService } from "@/pages/marketing/LocalPlaces";
import { PlaceDriverJobs } from "@/pages/marketing/DriverPlaces";
import ExtraServiceLanding from "@/pages/marketing/ExtraServiceLanding";
import { BoroughHub, LondonAreas } from "@/pages/marketing/LondonBoroughs";
import { GuideArticle, GuidesIndex } from "@/pages/marketing/Guides";
import AsapPage from "@/pages/marketing/AsapPages";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";
import FindJobs from "@/pages/marketing/FindJobs";
import TransportDirectory from "@/pages/marketing/TransportDirectory";
import { ASAP_PAGES } from "@/data/seo";
import { EXTRA_SERVICE_PAGES, GUIDES, LOCAL_PLACES, LONDON_AREAS_PATH, LONDON_BOROUGHS, PLACE_DRIVER_CITIES, PLACE_SERVICE_PAIRS } from "@/data/seo";
import Business from "@/pages/marketing/Business";
import Drivers from "@/pages/marketing/Drivers";
import FAQ from "@/pages/marketing/FAQ";
import Contact from "@/pages/marketing/Contact";
import TrustSafety from "@/pages/marketing/TrustSafety";
import About from "@/pages/marketing/About";
import Legal from "@/pages/marketing/Legal";

// Public app pages (no chrome)
const Settings = lazy(() => import("@/pages/Settings"));
const PasskeysSettings = lazy(() => import("@/pages/PasskeysSettings"));
const DriverProfilePublic = lazy(() => import("@/pages/DriverProfilePublic"));

// Auth (no marketing chrome)
import Welcome from "@/pages/auth/Welcome";
import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";
import ForgotPassword from "@/pages/auth/ForgotPassword";
import ResetPassword from "@/pages/auth/ResetPassword";

// Customer portal — Stage 2A-i (foundation) + Stage 2A-ii (active workflows)
const CustomerDashboard = lazy(() => import("@/pages/portal/customer/Dashboard"));
const CustomerBookings = lazy(() => import("@/pages/portal/customer/Bookings"));
const CustomerMessages = lazy(() => import("@/pages/portal/customer/Messages"));
const CustomerProfile = lazy(() => import("@/pages/portal/customer/Profile"));
const CustomerPostJob = lazy(() => import("@/pages/portal/customer/PostJob"));
const CustomerAsapRequest = lazy(() => import("@/pages/portal/customer/AsapRequest"));
const GetQuote = lazy(() => import("@/pages/GetQuote"));
import WhatIsCargoOne from "@/pages/marketing/WhatIsCargoOne";
import CompareMarketplaces from "@/pages/marketing/CompareMarketplaces";
import VerifyEmail from "@/pages/VerifyEmail";
import NewsletterUnsubscribe from "@/pages/marketing/NewsletterUnsubscribe";
import AnnouncementUnsubscribe from "@/pages/marketing/AnnouncementUnsubscribe";
const CustomerDispatch = lazy(() => import("@/pages/portal/customer/Dispatch"));
const CustomerJobDetail = lazy(() => import("@/pages/portal/customer/JobDetail"));
const CustomerBookingDetail = lazy(() => import("@/pages/portal/customer/BookingDetail"));
const CustomerBookingConfirmed = lazy(() => import("@/pages/portal/customer/BookingConfirmed"));

// Driver portal — Stage 2B
const DriverDashboard = lazy(() => import("@/pages/portal/driver/Dashboard"));
const DriverJobs = lazy(() => import("@/pages/portal/driver/Jobs"));
const DriverJobDetail = lazy(() => import("@/pages/portal/driver/JobDetail"));
const DriverMyJobs = lazy(() => import("@/pages/portal/driver/MyJobs"));
const DriverBookingDetail = lazy(() => import("@/pages/portal/driver/BookingDetail"));
const DriverEarnings = lazy(() => import("@/pages/portal/driver/Earnings"));
const DriverFleet = lazy(() => import("@/pages/portal/driver/Fleet"));
const DriverDocuments = lazy(() => import("@/pages/portal/driver/Documents"));
const DriverProfile = lazy(() => import("@/pages/portal/driver/Profile"));
const DriverLive = lazy(() => import("@/pages/portal/driver/Live"));
const DriverNotifications = lazy(() => import("@/pages/portal/driver/Notifications"));
const DriverLayout = lazy(() => import("@/layouts/DriverLayout").then((m) => ({ default: m.DriverLayout })));

// Admin portal — Stage 2C
const AdminDashboard = lazy(() => import("@/pages/portal/admin/Dashboard"));
const AdminAnalytics = lazy(() => import("@/pages/portal/admin/Analytics"));
const AdminUsers = lazy(() => import("@/pages/portal/admin/Users"));
const AdminDrivers = lazy(() => import("@/pages/portal/admin/Drivers"));
const AdminDriverDetail = lazy(() => import("@/pages/portal/admin/DriverDetail"));
const AdminJobs = lazy(() => import("@/pages/portal/admin/Jobs"));
const AdminBookings = lazy(() => import("@/pages/portal/admin/Bookings"));
const AdminCatalog = lazy(() => import("@/pages/portal/admin/Catalog"));
const AdminDepositBands = lazy(() => import("@/pages/portal/admin/DepositBands"));
const AdminBookingFeeBands = lazy(() => import("@/pages/portal/admin/BookingFeeBands"));
const AdminDispatchMonitor = lazy(() => import("@/pages/portal/admin/DispatchMonitor"));
const AdminQueues = lazy(() => import("@/pages/portal/admin/Queues"));
const AdminDriverCancellations = lazy(() => import("@/pages/portal/admin/DriverCancellations"));
const AdminFlaggedCustomers = lazy(() => import("@/pages/portal/admin/FlaggedCustomers"));
const AdminProfile = lazy(() => import("@/pages/portal/admin/Profile"));
const AdminLayout = lazy(() => import("@/layouts/AdminLayout").then((m) => ({ default: m.AdminLayout })));

// Driver / Admin portal stubs (Stages 2B / 2C)
const PortalStub = lazy(() => import("@/pages/portal/PortalStub").then((m) => ({ default: m.PortalStub })));

function PortalLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center" data-testid="portal-loading">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#FEE2E2] border-t-[#D62828]" />
    </div>
  );
}

function Marketing({ Page }) {
  return (
    <MarketingLayout>
      <Page />
    </MarketingLayout>
  );
}

function Customer({ Page }) {
  return (
    <CustomerLayout>
      <Page />
    </CustomerLayout>
  );
}

function Driver({ Page }) {
  return (
    <DriverLayout>
      <Page />
    </DriverLayout>
  );
}

function Admin({ Page }) {
  return (
    <AdminLayout>
      <Page />
    </AdminLayout>
  );
}

export default function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <ScrollToTop />
        <AnalyticsTracker />
        <AuthProvider>
          <Suspense fallback={<PortalLoading />}>
          <Routes>
            {/* Marketing */}
            <Route path="/" element={<Marketing Page={Home} />} />
            <Route path="/how-it-works" element={<Marketing Page={HowItWorks} />} />
            <Route path="/how-it-works/:slug" element={<Marketing Page={BookingTypeLanding} />} />
            <Route path="/services" element={<Marketing Page={Services} />} />
            <Route path="/services/:slug" element={<Marketing Page={ServiceLanding} />} />
            <Route path="/services/:slug/:city" element={<Marketing Page={ServiceCity} />} />
            <Route path="/couriers" element={<Marketing Page={CouriersIndex} />} />
            <Route path="/couriers/:city" element={<Marketing Page={CityHub} />} />
            <Route path="/business" element={<Marketing Page={Business} />} />
            <Route path="/drivers" element={<Marketing Page={Drivers} />} />
            <Route path="/drivers/jobs/:city" element={<Marketing Page={DriverCityLanding} />} />
            <Route path="/drivers/:slug" element={<Marketing Page={DriverTypeLanding} />} />
            {LOCAL_PLACES.map((c) => <Route key={`place-hub-${c.slug}`} path={`/couriers/${c.slug}`} element={<Marketing Page={PlaceHub} />} />)}
            {PLACE_SERVICE_PAIRS.map(([s, c]) => <Route key={`place-svc-${s.slug}-${c.slug}`} path={`/services/${s.slug}/${c.slug}`} element={<Marketing Page={PlaceService} />} />)}
            {PLACE_DRIVER_CITIES.map((c) => <Route key={`place-drv-${c.slug}`} path={`/drivers/jobs/${c.slug}`} element={<Marketing Page={PlaceDriverJobs} />} />)}
            {EXTRA_SERVICE_PAGES.map((s) => <Route key={`extra-svc-${s.slug}`} path={`/services/${s.slug}`} element={<Marketing Page={ExtraServiceLanding} />} />)}
            <Route path={LONDON_AREAS_PATH} element={<Marketing Page={LondonAreas} />} />
            {LONDON_BOROUGHS.map((b) => <Route key={`borough-${b.slug}`} path={`/couriers/london/${b.slug}`} element={<Marketing Page={BoroughHub} />} />)}
            <Route path="/guides" element={<Marketing Page={GuidesIndex} />} />
            {GUIDES.map((g) => <Route key={`guide-${g.slug}`} path={`/guides/${g.slug}`} element={<Marketing Page={GuideArticle} />} />)}
            {ASAP_PAGES.map((p) => <Route key={`asap-${p.path}`} path={p.path} element={<Marketing Page={AsapPage} />} />)}
            <Route path="/find-jobs" element={<Marketing Page={FindJobs} />} />
            <Route path="/transport-directory" element={<Marketing Page={TransportDirectory} />} />
            <Route path="/faq" element={<Marketing Page={FAQ} />} />
            <Route path="/contact" element={<Marketing Page={Contact} />} />
            <Route path="/trust-safety" element={<Marketing Page={TrustSafety} />} />
            <Route path="/about" element={<Marketing Page={About} />} />
            <Route path="/what-is-cargoone" element={<Marketing Page={WhatIsCargoOne} />} />
            <Route path="/compare-transport-marketplaces" element={<Marketing Page={CompareMarketplaces} />} />
            <Route path="/terms" element={<Marketing Page={() => <Legal slug="terms" />} />} />
            <Route path="/privacy" element={<Marketing Page={() => <Legal slug="privacy" />} />} />
            <Route path="/cookies" element={<Marketing Page={() => <Legal slug="cookies" />} />} />

            {/* Auth */}
            <Route path="/verify-email" element={<VerifyEmail />} />
            <Route path="/newsletter/unsubscribe" element={<Marketing Page={NewsletterUnsubscribe} />} />
            <Route path="/announcements/unsubscribe" element={<Marketing Page={AnnouncementUnsubscribe} />} />
            <Route path="/get-quote" element={<GetQuote />} />
            <Route path="/get-quote/asap" element={<GetQuote />} />
            <Route path="/auth/welcome" element={<Welcome />} />
            <Route path="/auth/login" element={<Login />} />
            <Route path="/auth/register" element={<Register />} />
            <Route path="/auth/forgot-password" element={<ForgotPassword />} />
            <Route path="/auth/reset" element={<ResetPassword />} />
            <Route path="/auth/reset-password" element={<ResetPassword />} />

            {/* Settings hub + public driver profile (parity with Expo) */}
            <Route path="/settings" element={<Settings />} />
            <Route path="/settings/passkeys" element={<PasskeysSettings />} />
            <Route path="/settings/:slug" element={<Settings />} />
            <Route path="/driver-profile/:id" element={<DriverProfilePublic />} />

            {/* Customer portal — Stage 2A-i */}
            <Route path="/customer" element={<Customer Page={CustomerDashboard} />} />
            <Route
              path="/customer/bookings"
              element={<Customer Page={CustomerBookings} />}
            />
            <Route
              path="/customer/messages"
              element={<Customer Page={CustomerMessages} />}
            />
            <Route
              path="/customer/profile"
              element={<Customer Page={CustomerProfile} />}
            />
            {/* Stage 2A-ii — active workflows */}
            <Route
              path="/customer/post-job"
              element={<Customer Page={CustomerPostJob} />}
            />
            <Route
              path="/customer/asap"
              element={<Customer Page={CustomerAsapRequest} />}
            />
            <Route
              path="/customer/dispatch/:jobId"
              element={<Customer Page={CustomerDispatch} />}
            />
            <Route
              path="/customer/booking/:id"
              element={<Customer Page={CustomerBookingDetail} />}
            />
            <Route
              path="/customer/booking-confirmed/:id"
              element={<Customer Page={CustomerBookingConfirmed} />}
            />
            <Route
              path="/customer/job/:id"
              element={<Customer Page={CustomerJobDetail} />}
            />
            {/* Catch any /customer/* not yet ported */}
            <Route
              path="/customer/*"
              element={<Customer Page={CustomerDashboard} />}
            />

            {/* Driver portal — Stage 2B */}
            <Route path="/driver" element={<Driver Page={DriverDashboard} />} />
            <Route path="/driver/jobs" element={<Driver Page={DriverJobs} />} />
            <Route path="/driver/job/:id" element={<Driver Page={DriverJobDetail} />} />
            <Route path="/driver/my-jobs" element={<Driver Page={DriverMyJobs} />} />
            <Route path="/driver/live" element={<Driver Page={DriverLive} />} />
            <Route path="/driver/booking/:id" element={<Driver Page={DriverBookingDetail} />} />
            <Route path="/driver/earnings" element={<Driver Page={DriverEarnings} />} />
            <Route path="/driver/fleet" element={<Driver Page={DriverFleet} />} />
            <Route path="/driver/documents" element={<Driver Page={DriverDocuments} />} />
            <Route path="/driver/profile" element={<Driver Page={DriverProfile} />} />
            <Route path="/driver/notifications" element={<Driver Page={DriverNotifications} />} />
            <Route path="/driver/*" element={<Driver Page={DriverDashboard} />} />

            {/* Admin portal — Stage 2C */}
            <Route path="/admin" element={<Admin Page={AdminDashboard} />} />
            <Route path="/admin/analytics" element={<Admin Page={AdminAnalytics} />} />
            <Route path="/admin/users" element={<Admin Page={AdminUsers} />} />
            <Route path="/admin/drivers" element={<Admin Page={AdminDrivers} />} />
            <Route path="/admin/driver/:id" element={<Admin Page={AdminDriverDetail} />} />
            <Route path="/admin/jobs" element={<Admin Page={AdminJobs} />} />
            <Route path="/admin/bookings" element={<Admin Page={AdminBookings} />} />
            <Route path="/admin/catalog" element={<Admin Page={AdminCatalog} />} />
            <Route path="/admin/deposit-bands" element={<Admin Page={AdminDepositBands} />} />
            <Route path="/admin/booking-fee-bands" element={<Admin Page={AdminBookingFeeBands} />} />
            <Route path="/admin/dispatch" element={<Admin Page={AdminDispatchMonitor} />} />
            <Route path="/admin/queues" element={<Admin Page={AdminQueues} />} />
            <Route path="/admin/driver-cancellations" element={<Admin Page={AdminDriverCancellations} />} />
            <Route path="/admin/flagged-customers" element={<Admin Page={AdminFlaggedCustomers} />} />
            <Route path="/admin/profile" element={<Admin Page={AdminProfile} />} />
            <Route path="/admin/*" element={<Admin Page={AdminDashboard} />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          </Suspense>
        </AuthProvider>
      </BrowserRouter>
    </div>
  );
}
