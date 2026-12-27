---
description: Architecture, Expo SDK 58, and TypeScript conventions for Upang Delivers
---

# Upang Delivers — Workspace Guidelines

## Monorepo Layout
- `mobile/` — React Native (Expo SDK 58, Expo Router, TypeScript 6.0)
- `backend/` — Node.js, Express, TypeScript, MongoDB Atlas, Socket.io
- `web/` — Optional web app (if added by a collaborator, place all web files here — **never** at the repository root)
- `docs/` — Architecture, API spec, database schema, and user guide

## Collaborator & Web App Rules
- **Isolation**: Keep `web/` completely self-contained with its own `package.json`, dependencies, and build config; do not modify `mobile/` or `backend/` unless integrating shared API contracts.
- **Ports & Ignores**: Avoid dev ports `5000` (`backend/`) and `8081` (`mobile/`). Add any framework-specific build folders (e.g., `.next/`) to `.gitignore`.
- **Branching**: Work on a feature branch (e.g., `feat/web`) rather than pushing directly to `main` to avoid merge conflicts on root files (`README.md`, `CHANGELOG.md`, `.gitignore`).

## Mobile (`mobile/`) Conventions
- **Thin Routes**: Keep files in `mobile/app/` as thin route wrappers that import screens from `mobile/src/features/<feature>/screens/`.
- **Design Tokens**: Use `COLORS`, `SPACING`, and `RADIUS` from `mobile/src/constants/theme.ts` instead of hardcoded hex colors.
- **TypeScript 6.0**: Do **not** set `"baseUrl": "."` in `mobile/tsconfig.json` (deprecated in TS 6.0); use relative `./src/*` and `./assets/*` targets in `paths`.
- **Expo Router Peer Dependencies**: Keep `expo-asset`, `expo-linking`, `expo-constants`, and `@expo/vector-icons` explicitly listed in `mobile/package.json` (and `expo-asset` in `app.config.ts` `plugins`), as Expo SDK 58 does not auto-hoist them.
- **Verification**: Run `npm --prefix F:\Folders\Capstone\mobile run typecheck` after any TypeScript or dependency change.
- **Changelog**: Always update `CHANGELOG.md` at the repository root after changes are made and accepted.
