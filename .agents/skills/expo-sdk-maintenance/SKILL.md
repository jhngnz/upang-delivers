---
name: expo-sdk-maintenance
description: >-
  Use this skill when upgrading Expo SDK versions, resolving Metro bundling
  "Unable to resolve" errors for expo-router peer dependencies, or fixing npm
  ERESOLVE conflicts in mobile/.
---

# Expo SDK Maintenance & Troubleshooting

## Steps

1. **Check available SDK versions**:
   `npm view expo dist-tags --json`
2. **Inspect `expo-router` peer dependencies** if Metro reports a missing `expo-*` module:
   Check `mobile/node_modules/expo-router/package.json` (`peerDependencies`) and ensure `expo-linking`, `expo-constants`, `expo-asset`, and `@expo/vector-icons` are explicitly installed.
3. **Clean upgrade on major SDK bumps** (prevents stale `ERESOLVE` conflicts):
   - Update `mobile/package.json` with the target SDK versions.
   - Remove `mobile/node_modules` and `mobile/package-lock.json` before running `npm install`.
   - If a transitive `react-dom` patch version conflicts with `react`, install with `--legacy-peer-deps`.
4. **Verify**:
   - Run `npm --prefix F:\Folders\Capstone\mobile run typecheck` (`tsc --noEmit`).
   - Run `npx expo start -c` in `mobile/` to clear Metro cache and confirm bundling succeeds.
