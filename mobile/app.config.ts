import { ExpoConfig, ConfigContext } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'Upang Delivers',
  slug: 'upang-delivers',
  version: '1.0.0',
  orientation: 'portrait',
  scheme: 'upang-delivers',
  userInterfaceStyle: 'automatic',
  plugins: ['expo-router', 'expo-secure-store', 'expo-asset', 'expo-font', 'expo-image'],
});
