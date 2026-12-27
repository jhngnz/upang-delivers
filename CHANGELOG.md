# Changelog — Upang Delivers

All notable changes to this project are documented in this file.

## [Unreleased] — 2026-12-27

### Added
- **Monorepo Scaffold (`F:\Folders\Capstone`)**:
  - Created `mobile/` (Expo + React Native + TypeScript), `backend/` (Node.js + Express + TypeScript + MongoDB Atlas + Socket.io), and `docs/` (`architecture.md`, `api-spec.md`, `database-schema.md`, `user-guide.md`).
  - Added root `README.md` and `.gitignore`.
  - Pushed initial scaffold commit (`1542179`) to `https://github.com/jhngnz/upang-delivers.git` (`main`).
- **Figma UI Implementation (`mobile/`)**:
  - Downloaded Figma image assets (`mascot.png`, `avatar-runner.png`, `avatar-client.png`) into `mobile/assets/images/`.
  - Built shared UI components: `Button.tsx`, `Badge.tsx`, and `AppHeader.tsx`.
  - Implemented 5 screens from Figma:
    - `LandingScreen.tsx` (`app/index.tsx`)
    - `RoleSelectScreen.tsx` (`app/(auth)/role-select.tsx`)
    - `LoginScreen.tsx` (`app/(auth)/login.tsx`)
    - `BrowseErrandsScreen.tsx` & `ErrandCard.tsx` (`app/(tabs)/index.tsx`)
    - `MyGigsScreen.tsx` & `ActiveGigCard.tsx` (`app/(tabs)/errands.tsx`)
- **Workspace Customizations**:
  - Created `AGENTS.md` for project conventions and `CHANGELOG.md` tracking.
  - Created `.agents/skills/expo-sdk-maintenance/SKILL.md` for Expo SDK upgrades and dependency troubleshooting.

### Changed
- **Workspace Rules (`AGENTS.md`)**:
  - Added collaborator and `web/` monorepo isolation rules to `AGENTS.md`.
- **Documentation (`README.md`)**:
  - Expanded `README.md` with prerequisites, step-by-step mobile and backend setup instructions, `.env` local IP guidance for Expo Go, project structure overview, and troubleshooting tips.
- **Expo SDK 58 Upgrade (`mobile/`)**:
  - Upgraded `expo` (`^58.1.5`), `react` (`19.3.0`), `react-native` (`0.88.2`), `expo-router` (`~58.1.2`), and `typescript` (`~6.0.3`).
  - Installed required `expo-router` peer dependencies (`expo-asset`, `expo-linking`, `expo-constants`, `@expo/vector-icons`) and added `expo-asset` to `app.config.ts` `plugins`.
  - Updated `mobile/tsconfig.json` to remove deprecated `baseUrl` for TypeScript 6.0 and updated `tabBarIcon` color typing in `mobile/app/(tabs)/_layout.tsx`.
  - Updated `mobile/src/constants/theme.ts` and `errandCategories.ts` to match the Figma design tokens and categories.
