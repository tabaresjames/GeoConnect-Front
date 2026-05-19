import { DarkTheme, DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { FavoritosProvider } from "../src/context/FavoritosContext";
import { AuthProvider } from "../src/context/AuthContext";

import { useColorScheme } from "@/hooks/use-color-scheme";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {

  const colorScheme = useColorScheme();

  return (
    <SafeAreaProvider>

      <AuthProvider>

        <FavoritosProvider>

          <ThemeProvider
            value={
              colorScheme === "dark"
                ? DarkTheme
                : DefaultTheme
            }
          >

            <Stack screenOptions={{ headerShown: false }} />

            <StatusBar style="auto" />

          </ThemeProvider>

        </FavoritosProvider>

      </AuthProvider>

    </SafeAreaProvider>
  );
}