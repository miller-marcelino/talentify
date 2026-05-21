import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="login-choice" />
        <Stack.Screen name="signup" />
        <Stack.Screen name="onboarding-success" />
        <Stack.Screen name="login" />
        <Stack.Screen name="home" />
        <Stack.Screen name="reviews" />
        <Stack.Screen name="profile" />
        <Stack.Screen name="resume" />
        <Stack.Screen name="performance-chat" />
      </Stack>
      <StatusBar style="dark" />
    </>
  );
}
