# Match the Deck

A memory matching game built with [Expo](https://expo.dev) (SDK 57) and [Expo Router](https://docs.expo.dev/router/introduction/). Flip two cards at a time, remember what you saw, and clear the table.

Pick a difficulty on the home screen:

| Mode   | Grid  | Preview |
| ------ | ----- | ------- |
| Easy   | 3×4   | 2s      |
| Medium | 4×4   | 1.5s    |
| Hard   | 4×6   | 1s      |

Score comes from matches, combo streaks, and leftover time. Misses cost points.

## Prerequisites

- [Node.js](https://nodejs.org/) 20 or later
- npm (comes with Node)
- A phone with [Expo Go](https://expo.dev/go), or an iOS Simulator / Android Emulator

## Run it

```bash
git clone https://github.com/collskin/RNCourse.git
cd RNCourse
npm install
npm start
```

That starts the Expo dev server. From the terminal (or the QR code in the terminal):

- **Phone** — install Expo Go, then scan the QR code
- **iOS Simulator** — press `i` (macOS with Xcode)
- **Android Emulator** — press `a` (Android Studio emulator running)
- **Web** — press `w`, or run `npm run web`

### Native builds (optional)

`npm start` is enough for Expo Go. To compile native iOS or Android apps locally:

```bash
npm run ios      # requires Xcode
npm run android  # requires Android Studio
```

## Project layout

```
src/
  app/           # screens (file-based routing)
  components/    # board, cards, score bar, result modal
  constants/     # levels and theme
  hooks/         # game state
  utils/         # deck builder
```

Edit files under `src/` and the app reloads automatically.

## License

MIT (see [LICENSE](LICENSE)).
