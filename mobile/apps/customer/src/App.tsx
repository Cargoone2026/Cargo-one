import React, { useCallback, useEffect, useRef } from "react";
import { NavigationContainer, createNavigationContainerRef } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import * as SplashScreen from "expo-splash-screen";
import { StripeProvider } from "@stripe/stripe-react-native";
import { CustomerAPI } from "@cargoone/core";

import { LoginScreen } from "./screens/Login";
import { RegisterScreen } from "./screens/Register";
import { PasswordResetScreen } from "./screens/PasswordReset";
import { HomeScreen } from "./screens/Home";
import { BookingsScreen } from "./screens/Bookings";
import { BookingDetailScreen } from "./screens/BookingDetail";
import { CreateJobScreen } from "./screens/CreateJob";
import { BidsScreen } from "./screens/Bids";
import { BidChatScreen } from "./screens/BidChat";
import { PaymentScreen } from "./screens/Payment";
import { ReviewScreen } from "./screens/Review";
import { SettingsScreen } from "./screens/Settings";
import { PasskeysScreen } from "./screens/Passkeys";
import { MessagesScreen } from "./screens/Messages";
import { ProfileScreen } from "./screens/Profile";
import { EditProfileScreen } from "./screens/EditProfile";
import { ChangePasswordScreen } from "./screens/ChangePassword";
import { PostJobScreen } from "./screens/PostJob";
import { AsapScreen } from "./screens/Asap";
import { LegalScreen } from "./screens/Legal";
import { AboutScreen } from "./screens/About";
import { SupportScreen } from "./screens/Support";
import { DeleteAccountScreen } from "./screens/DeleteAccount";
import { BookingConfirmedScreen } from "./screens/BookingConfirmed";
import { JobDetailScreen } from "./screens/JobDetail";
import { DispatchScreen } from "./screens/Dispatch";
import { DriverProfileScreen } from "./screens/DriverProfile";
import { AuthContext, useAuthValue } from "./AuthContext";
import { LoadingScreen } from "./components/LoadingScreen";
import { AppShell } from "./components/AppShell";
import { BiometricGate } from "./components/BiometricGate";
import {
  initPushForegroundHandler,
  registerForPushNotifications,
  unregisterCurrentToken,
  usePushNavigation,
  resolveBookingTab,
  bidChatRoute,
  type PushDataPayload,
} from "./pushNotifications";

// Configure the foreground notification handler once at module load — the
// customer + driver apps both need this in place before the first
// `Notifications.addNotificationReceivedListener` fires.
initPushForegroundHandler();

// Hold the native splash until we've finished the auth-hydration pass.
SplashScreen.preventAutoHideAsync().catch(() => {});

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  PasswordReset: undefined;
  Home: undefined;
  PostJob: { rebookFromJob?: any } | undefined;
  Asap: { rebookFromJob?: any } | undefined;
  Bookings: undefined;
  Messages: undefined;
  Profile: undefined;
  EditProfile: undefined;
  ChangePassword: undefined;
  BookingDetail: { bookingId: string; initialTab?: "overview" | "chat" | "pod" };
  CreateJob: { serviceTiming: "asap" | "scheduled"; serviceType: "transport" | "recovery" | "big" };
  Bids: { jobId: string };
  Payment: { bookingId: string };
  Review: { bookingId: string; driverId?: string };
  Passkeys: undefined;
  Settings: undefined;
  Legal: { slug: "terms" | "privacy" | "cookies" };
  About: undefined;
  Support: undefined;
  DeleteAccount: undefined;
  BookingConfirmed: { bookingId: string };
  JobDetail: { jobId: string };
  Dispatch: { jobId: string; bookingId?: string };
  DriverProfile: { driverId: string };
  BidChat: { threadId?: string; jobId?: string; driverId?: string; title?: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const navigationRef = createNavigationContainerRef<RootStackParamList>();

/**
 * PushBridge — lives inside the authenticated tree and glues expo-notifications
 * to the customer app. On mount (i.e. after login) it registers the current
 * device's ExponentPushToken with the backend; on unmount / logout it removes
 * that token from the account. Also routes notification taps into the
 * navigation tree using the customer's payload contract:
 *   { booking_id?: string, job_id?: string, ... }
 */
function PushBridge() {
  const tokenRef = useRef<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    registerForPushNotifications(CustomerAPI.registerPushToken).then((tok) => {
      if (!cancelled) tokenRef.current = tok;
    });
    return () => {
      cancelled = true;
      // Fire-and-forget — logout must never be blocked by a failing unregister.
      unregisterCurrentToken(CustomerAPI.unregisterPushToken, tokenRef.current);
      tokenRef.current = null;
    };
  }, []);

  const navigate = useCallback((data: PushDataPayload) => {
    if (!navigationRef.isReady()) {
      // Cold-start race — retry once navigation has mounted.
      setTimeout(() => navigate(data), 300);
      return;
    }
    const nav = navigationRef as unknown as { navigate: (name: string, params?: any) => void };
    // Honour an explicit `data.target` set by the backend (`backend/server.py`
    // adds `"target": "chat"` to new-message pushes and `"target": "pod"` to
    // POD-uploaded pushes). Missing / unknown targets fall through to the
    // Overview tab, matching every other BookingDetail call site that passes
    // only { bookingId }.
    const bidChat = bidChatRoute(data);
    if (bidChat) {
      nav.navigate("BidChat", bidChat);
      return;
    }
    const initialTab = resolveBookingTab(data.target, data.title);
    if (typeof data.booking_id === "string" && data.booking_id) {
      nav.navigate("BookingDetail", initialTab ? { bookingId: data.booking_id, initialTab } : { bookingId: data.booking_id });
    } else if (typeof data.job_id === "string" && data.job_id) {
      nav.navigate("JobDetail", { jobId: data.job_id });
    } else {
      nav.navigate("Messages");
    }
  }, []);
  usePushNavigation(navigate);
  return null;
}

/**
 * withShell wraps a route inside <AppShell> so the Cargo One
 * responsive sidebar is present on primary destinations. Detail
 * screens (Booking / Job / Dispatch / Payment / etc.) render without
 * the sidebar for a focused workflow, matching the pattern used on
 * the web portal where those pages consume the full content width.
 */
function withShell<C extends React.ComponentType<any>>(Component: C) {
  const Wrapped: React.FC<any> = (props) => (
    <AppShell>
      <Component {...props} />
    </AppShell>
  );
  Wrapped.displayName = `WithShell(${(Component as any).displayName || (Component as any).name || "Screen"})`;
  return Wrapped;
}

export function App() {
  const authValue = useAuthValue();
  const { user, hydrated } = authValue;

  useEffect(() => {
    // Dismiss the *native* Expo launch splash immediately after the
    // React tree mounts. Our own <LoadingScreen> covers any remaining
    // hydration wait, so keeping the native splash alive here would
    // just risk it lingering forever if hydration ever hangs.
    SplashScreen.hideAsync().catch(() => {});
  }, []);

  return (
    <SafeAreaProvider>
      <StripeProvider
        publishableKey={process.env.EXPO_PUBLIC_STRIPE_PK || ""}
        merchantIdentifier="merchant.co.uk.cargoone"
      >
        <AuthContext.Provider value={authValue}>
          <StatusBar style={hydrated ? "dark" : "light"} />
          {!hydrated ? (
            <LoadingScreen />
          ) : (
            <BiometricGate>
              <NavigationContainer ref={navigationRef}>
              <Stack.Navigator screenOptions={{ headerShown: false, animation: "slide_from_right" }}>
                {!user ? (
                  <>
                    <Stack.Screen name="Login" component={LoginScreen} />
                    <Stack.Screen name="Register" component={RegisterScreen} />
                    <Stack.Screen name="PasswordReset" component={PasswordResetScreen} />
                  </>
                ) : (
                  <>
                    {/* Primary destinations — hosted inside the Cargo One sidebar shell. */}
                    <Stack.Screen name="Home" component={withShell(HomeScreen)} />
                    <Stack.Screen name="PostJob" component={withShell(PostJobScreen)} />
                    <Stack.Screen name="Asap" component={withShell(AsapScreen)} />
                    <Stack.Screen name="Bookings" component={withShell(BookingsScreen)} />
                    <Stack.Screen name="Messages" component={withShell(MessagesScreen)} />
                    <Stack.Screen name="Profile" component={withShell(ProfileScreen)} />

                    {/* Focused workflows — full-width without the sidebar. */}
                    <Stack.Screen name="BookingDetail" component={BookingDetailScreen} />
                    <Stack.Screen name="CreateJob" component={CreateJobScreen} />
                    <Stack.Screen name="Bids" component={BidsScreen} />
                    <Stack.Screen name="BidChat" component={BidChatScreen} />
                    <Stack.Screen name="Payment" component={PaymentScreen} />
                    <Stack.Screen name="Review" component={ReviewScreen} />
                    <Stack.Screen name="Passkeys" component={PasskeysScreen} />
                    <Stack.Screen name="EditProfile" component={EditProfileScreen} />
                    <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} />
                    <Stack.Screen name="Settings" component={SettingsScreen} />
                    <Stack.Screen name="Legal" component={LegalScreen} />
                    <Stack.Screen name="About" component={AboutScreen} />
                    <Stack.Screen name="Support" component={SupportScreen} />
                    <Stack.Screen name="DeleteAccount" component={DeleteAccountScreen} />
                    <Stack.Screen name="BookingConfirmed" component={BookingConfirmedScreen} />
                    <Stack.Screen name="JobDetail" component={JobDetailScreen} />
                    <Stack.Screen name="Dispatch" component={DispatchScreen} />
                    <Stack.Screen name="DriverProfile" component={DriverProfileScreen} />
                  </>
                )}
              </Stack.Navigator>
              {user ? <PushBridge /> : null}
            </NavigationContainer>
            </BiometricGate>
          )}
        </AuthContext.Provider>
      </StripeProvider>
    </SafeAreaProvider>
  );
}
