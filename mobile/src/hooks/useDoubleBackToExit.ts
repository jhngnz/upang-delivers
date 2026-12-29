import { useEffect, useRef } from 'react';
import { BackHandler, Platform, ToastAndroid } from 'react-native';
import { usePathname } from 'expo-router';

const TAB_ROOT_PATHS = new Set([
  '/',
  '/errands',
  '/post',
  '/requests',
  '/profile',
]);

const EXIT_WINDOW_MS = 2000;

export function useDoubleBackToExit() {
  const pathname = usePathname();
  const lastBackPressRef = useRef<number>(0);

  useEffect(() => {
    if (Platform.OS !== 'android') {
      return;
    }

    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        if (!TAB_ROOT_PATHS.has(pathname)) {
          return false;
        }

        const now = Date.now();
        if (now - lastBackPressRef.current < EXIT_WINDOW_MS) {
          BackHandler.exitApp();
          return true;
        }

        lastBackPressRef.current = now;
        ToastAndroid.show('Press back again to exit', ToastAndroid.SHORT);
        return true;
      }
    );

    return () => subscription.remove();
  }, [pathname]);
}
