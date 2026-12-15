import { Stack } from "expo-router";
import { Platform } from "react-native";

// On web, react-native-web warns when a touch ends without a recorded touch
// start (for example, a tap made while the page is still loading). This is a
// harmless dev-only warning, so hide it to keep the console clean.
if (Platform.OS === "web") {
  const originalWarn = console.warn;
  console.warn = (...args: unknown[]) => {
    const first = typeof args[0] === "string" ? args[0] : "";
    if (
      first.includes("Cannot record touch end without a touch start") ||
      first.includes("Cannot record touch move without a touch start")
    ) {
      return;
    }
    originalWarn(...args);
  };
}

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
