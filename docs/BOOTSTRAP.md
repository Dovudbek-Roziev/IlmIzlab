# Expo bootstrap
Use a supported Node LTS version compatible with the chosen Expo SDK. Generate a fresh Expo Router TypeScript template in a temporary directory, verify dependencies, and merge scaffold files without overwriting existing documentation or brand assets. Install native packages with npx expo install. Commit the lockfile. Run typecheck, expo install --check and expo-doctor before claiming scaffold readiness.
The SVG brand asset is a vector source; export a 1024×1024 PNG before configuring the native app icon.

## Confirmed SDK target
Expo SDK 58 is the user-selected target. Verify availability and the official compatible React, React Native, Expo Router and native dependency versions before generating the lockfile. Do not silently downgrade or invent dependency versions.
