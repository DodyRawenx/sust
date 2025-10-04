import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="config" />
      <Stack.Screen name="sobre" />
      <Stack.Screen name="ajuda" />
    </Stack>
  );
}
