---
description: Architecture, Expo SDK 58, and TypeScript conventions for Upang Delivers
---

# Upang Delivers — Workspace Guidelines

## Monorepo Layout
- `mobile/` — React Native (Expo SDK 58, Expo Router, TypeScript 6.0)
- `backend/` — Node.js, Express, TypeScript, MongoDB Atlas, Socket.io
- `docs/` — Architecture, API spec, database schema, and user guide

## Mobile (`mobile/`) Conventions
- **Thin Routes**: Keep files in `mobile/app/` as thin route wrappers that import screens from `mobile/src/features/<feature>/screens/`.
- **Design Tokens**: Use `COLORS`, `SPACING`, and `RADIUS` from `mobile/src/constants/theme.ts` instead of hardcoded hex colors.
- **TypeScript 6.0**: Do **not** set `"baseUrl": "."` in `mobile/tsconfig.json` (deprecated in TS 6.0); use relative `./src/*` and `./assets/*` targets in `paths`.
- **Expo Router Peer Dependencies**: Keep `expo-asset`, `expo-linking`, `expo-constants`, and `@expo/vector-icons` explicitly listed in `mobile/package.json` (and `expo-asset` in `app.config.ts` `plugins`), as Expo SDK 58 does not auto-hoist them.
- **Verification**: Run `npm --prefix F:\Folders\Capstone\mobile run typecheck` after any TypeScript or dependency change.
- **Changelog**: Always update `CHANGELOG.md` at the repository root after changes are made and accepted.
