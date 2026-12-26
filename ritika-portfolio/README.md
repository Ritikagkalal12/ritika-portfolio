# Ritika Kalal portfolio (React Native + Expo)

One codebase for Android, iOS and web.

## Run
    npm install
    npx expo start        # then press w (web), a (Android) or i (iOS, Mac only)

## Edit
- `src/data.js`: links, projects, experience, skills
- `src/theme.js`: colours and fonts
- `assets/photo.jpg`: your photo
- `App.js`: layout

## Publish the web version
    npx expo export --platform web      # output is in dist/

For GitHub Pages use a repository named `yourusername.github.io` and upload the contents of `dist/`,
including an empty file called `.nojekyll` (without it the `_expo` folder is not served).
