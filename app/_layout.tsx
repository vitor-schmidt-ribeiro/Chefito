import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="login" />
      <Stack.Screen name="home" />
      <Stack.Screen name="register-step1" />
      <Stack.Screen name="register-step2" />
      <Stack.Screen name="register-success" />
      <Stack.Screen name="forgot-password" />
      <Stack.Screen name="forgot-password-code" />
      <Stack.Screen name="forgot-password-new" />
      <Stack.Screen name="forgot-password-success" />
      <Stack.Screen name="favorites" />
      <Stack.Screen name="my-account" />
      <Stack.Screen name="create-recipe-step1" />
      <Stack.Screen name="create-recipe-step2" />
      <Stack.Screen name="create-recipe-step3" />
      <Stack.Screen name="create-recipe-step4" />
      <Stack.Screen name="create-recipe-step5" />
      <Stack.Screen name="delete-account-confirm" />
      <Stack.Screen name="delete-account-success" />
    </Stack>
  );
}
