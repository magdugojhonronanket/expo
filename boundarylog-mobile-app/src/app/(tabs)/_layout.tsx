import Ionicons from "@expo/vector-icons/Ionicons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Redirect, Tabs } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";

const ACTIVE = "#208AEF";
const INACTIVE = "gray";

export default function TabsLayout() {
  const [role, setRole] = useState<string | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    async function checkUser() {
      try {
        const token = await AsyncStorage.getItem("token");
        const userData = await AsyncStorage.getItem("user");

        let role: string | null = null;
        try {
          role = token && userData ? JSON.parse(userData)?.role ?? null : null;
        } catch {
          role = null;
        }

        if (!role) {
          // Clear an incomplete session so the app does not bounce between
          // login and tabs (which causes a navigation loop).
          await AsyncStorage.multiRemove(["token", "user"]);
          setRole("guest");
        } else {
          setRole(role);
        }
      } catch {
        setRole("guest");
      } finally {
        setChecking(false);
      }
    }

    checkUser();
  }, []);

  if (checking) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (role === "guest") {
    return <Redirect href="/" />;
  }

  const isOperator = role === "operator";

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: ACTIVE,
        tabBarInactiveTintColor: INACTIVE,
      }}
    >
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="person"
              size={size}
              color={focused ? ACTIVE : INACTIVE}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="tab-one"
        options={{
          title: "Dashboard",
          href: isOperator ? "/(tabs)/tab-one" : null,
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="grid"
              size={size}
              color={focused ? ACTIVE : INACTIVE}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="tab-two"
        options={{
          title: "Dashboard",
          href: isOperator ? null : "/(tabs)/tab-two",
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="speedometer"
              size={size}
              color={focused ? ACTIVE : INACTIVE}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="remittances"
        options={{
          title: "Remittances",
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="receipt-outline"
              size={size}
              color={focused ? ACTIVE : INACTIVE}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="drivers"
        options={{
          title: "Drivers",
          href: isOperator ? undefined : null,
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="people"
              size={size}
              color={focused ? ACTIVE : INACTIVE}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="units"
        options={{
          title: "Units",
          href: isOperator ? undefined : null,
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="bicycle"
              size={size}
              color={focused ? ACTIVE : INACTIVE}
            />
          ),
        }}
      />
    </Tabs>
  );
}
