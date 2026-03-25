import { DarkTheme, DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { useColorScheme } from "@/hooks/use-color-scheme";
import { AuthProvider } from "../context/AuthContext";
import { CartProvider } from "../context/CartContext";

// root layout that wraps the whole app
export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    // auth and cart state are shared across the app
    <AuthProvider>
      <CartProvider>
        {/* apply light/dark theme automatically */}
        <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
          <Stack>
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen
              name="cart"
              options={{ title: "My Cart" }}
            />
            <Stack.Screen
              name="tutorials"
              options={{ title: "Tutorial List" }}
            />
            <Stack.Screen
              name="add-tutorial"
              options={{ title: "Add Tutorial" }}
            />
            <Stack.Screen
              name="edit-tutorial"
              options={{ title: "Edit Tutorial" }}
            />
            <Stack.Screen
              name="customer"
              options={{ title: "Customer Tutorials" }}
            />
            <Stack.Screen
              name="admin-home"
              options={{ title: "Admin Panel" }}
            />
            <Stack.Screen
              name="customer-home"
              options={{ title: "Customer Home" }}
            />
            <Stack.Screen
              name="modal"
              options={{ presentation: "modal", title: "Modal" }}
            />
          </Stack>

          {/* controls the status bar style */}
          <StatusBar style="auto" />
        </ThemeProvider>
      </CartProvider>
    </AuthProvider>
  );
}