# My Closet

A closet and outfit builder for Android. Add photos of your clothes, tap them to see them layered on a board, and get honest advice on color, fit and layering. Photos stay on the phone. There are no accounts and no server.

## Install on your phone
1. On your phone, sign in to GitHub and open **Releases** in this repo.
2. Tap `my-closet.apk`, then open it and allow the install.
3. New versions install over the old one and keep your closet. Make a **Backup** first anyway.

## Where things are
- `www/` is the whole app. `app.js` does the work, `styles.js` holds the three styles, `palettes.js` the color pairings.
- `android/` wraps it as an Android app with Capacitor.
- `.github/workflows/android.yml` builds the APK on every push, tries it on an emulator, and publishes a release from `main`.

## Try it on a computer
`npm run serve`, then open http://localhost:8123

Keep this repo private: it holds photos of real clothes and the key that signs the app.
