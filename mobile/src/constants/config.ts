export const CONFIG = {
  apiUrl: process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:5000/api',
  socketUrl: process.env.EXPO_PUBLIC_SOCKET_URL ?? 'http://localhost:5000',
} as const;
