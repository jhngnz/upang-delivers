import { Tabs } from 'expo-router';
import { AppTabBar } from '@/components/layout/AppTabBar';
import { useDoubleBackToExit } from '@/hooks/useDoubleBackToExit';

export default function TabsLayout() {
  useDoubleBackToExit();

  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={({ state }) => <AppTabBar state={state} />}
    >
      <Tabs.Screen name="index" options={{ title: 'Browse' }} />
      <Tabs.Screen name="errands" options={{ title: 'My Gigs' }} />
      <Tabs.Screen name="post" options={{ title: 'Post' }} />
      <Tabs.Screen name="requests" options={{ title: 'My Requests' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
      <Tabs.Screen name="activity" options={{ href: null }} />
    </Tabs>
  );
}
