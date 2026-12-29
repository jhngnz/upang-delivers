import { Stack } from 'expo-router';
import { RoleProvider } from '@/features/auth/hooks/useRole';
import { useAppFonts } from '@/hooks/useAppFonts';

export default function RootLayout() {
  const [fontsLoaded] = useAppFonts();

  if (!fontsLoaded) {
    return null;
  }

  return (
    <RoleProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="errand/create" />
        <Stack.Screen name="errand/[id]" />
        <Stack.Screen
          name="errand/[id]/rate"
          options={{ presentation: 'transparentModal', animation: 'fade' }}
        />
      </Stack>
    </RoleProvider>
  );
}
