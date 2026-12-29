# Upang Delivers

A Campus-Based Peer Errand-Delivery Application for **PHINMA University of Pangasinan** students.

## Tech Stack

- **Mobile (`mobile/`)**: React Native, Expo SDK 58, Expo Router, TypeScript 6
- **Backend (`backend/`)**: Node.js, Express, TypeScript, MongoDB Atlas (Mongoose), Socket.io, JWT
- **Docs (`docs/`)**: System architecture, API specification, database schema, and user guide

---

## Prerequisites

1. **Node.js** (v20+ recommended; tested on v24) and **npm**
2. **Expo Go** app installed on your Android/iOS phone (must support **Expo SDK 58**), or an Android/iOS emulator
3. **MongoDB Atlas** connection string (for running the backend API)

---

## Running the Mobile App (`mobile/`)

1. Navigate to the mobile directory and install dependencies:
   ```powershell
   cd mobile
   npm install --legacy-peer-deps
   ```
   > Use `--legacy-peer-deps` if npm reports a `react` / `react-dom` peer dependency conflict.

2. Create your environment file from the example:
   ```powershell
   Copy-Item .env.example .env
   ```
   - If testing on a **physical phone** with Expo Go, replace `localhost` in `.env` with your computer's local Wi-Fi IPv4 address (e.g., `http://192.168.1.10:5000/api`).

3. Start the Expo development server:
   ```powershell
   npx expo start -c
   ```
   - Scan the QR code with **Expo Go** (make sure your phone and PC are on the same Wi-Fi network), or press `a` for Android emulator / `w` for web.

4. Verify TypeScript types before committing:
   ```powershell
   npm run typecheck
   ```

---

## Running the Backend API (`backend/`)

1. Navigate to the backend directory and install dependencies:
   ```powershell
   cd backend
   npm install
   ```

2. Create your environment file:
   ```powershell
   Copy-Item .env.example .env
   ```
   Update `MONGODB_URI`, `JWT_SECRET`, and `CLIENT_ORIGIN` in `backend/.env`.

3. Start the development server:
   ```powershell
   npm run dev
   ```
   Verify it's running by visiting `http://localhost:5000/api/health`.

---

## Project Structure

```text
Capstone/
├── mobile/
│   ├── app/                # Expo Router thin route wrappers ((auth), (tabs), errand)
│   ├── assets/             # App images, icons, and fonts
│   └── src/
│       ├── components/     # Shared UI primitives & layout headers
│       ├── constants/      # Theme tokens, campus locations, categories, config
│       └── features/       # Feature modules (auth, errands, tracking, etc.)
├── backend/
│   └── src/
│       ├── config/         # Environment & MongoDB Atlas connection
│       ├── middleware/     # JWT auth, validation, error handling
│       └── modules/        # Feature-aligned REST & Socket.io modules
└── docs/                   # Capstone documentation & specs
```

---

## Troubleshooting

- **Metro bundler cache issues**: Run `npx expo start -c` in `mobile/` to clear the cache.
- **Phone can't connect to Expo Go**: Make sure your PC and phone are on the same Wi-Fi network, or run `npx expo start --tunnel`.
- **Missing `expo-*` module error**: Check `mobile/package.json` to ensure `expo-asset`, `expo-linking`, `expo-constants`, `expo-font`, `expo-image`, and `@expo/vector-icons` are installed.
- **Custom fonts not rendering**: Fonts are bundled via `@expo-google-fonts/*` and loaded through `expo-font` in `mobile/src/hooks/useAppFonts.ts`; restart with `npx expo start -c` if fonts fail to load after installing packages.
