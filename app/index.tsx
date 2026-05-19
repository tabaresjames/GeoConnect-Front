import { ActivityIndicator, View } from "react-native";
import { Redirect } from "expo-router";
import { useAuth } from "../src/context/AuthContext";

export default function Index() {

  const {
    token,
    isLoading,
  } = useAuth();

  // Mientras carga AsyncStorage
  if (isLoading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#0f172a",
        }}
      >
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  // Si tiene token → home
  if (token) {
    return <Redirect href="/(tabs)/home" />;
  }

  // Si NO tiene token → login
  return <Redirect href="/login" />;
}