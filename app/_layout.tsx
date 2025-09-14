import { StatusBar, StyleSheet } from "react-native";
import React from "react";
import { Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { AuthProvider } from "@/hooks/useAuth";

const RootLayout = () => {
  return (
    <AuthProvider>
    <SafeAreaView style={styles.bg}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="auth" />
        <Stack.Screen name="main" />
      </Stack>
      <StatusBar backgroundColor={"black"} />
    </SafeAreaView>
    </AuthProvider>
  );
};

export default RootLayout;

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    backgroundColor: "#222",
  },
});
