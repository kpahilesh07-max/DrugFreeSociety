# Drug-Free Life — Anti-Drug Awareness App

An Expo + React Native + TypeScript app for students and young adults:
education about substance risks, a non-clinical self-reflection check,
helpline/resource lookup, a drug-free pledge, and daily motivational tips.

## Architecture

- **Expo (managed workflow) + TypeScript** — runs the same code on iOS,
  Android, and web with no native build config required to get started.
- **React Navigation** — a root native-stack navigator holds Onboarding,
  and a bottom-tab navigator (`MainTabs`) for Home / Learn / Helplines /
  Daily Tip / About. Detail screens (topic detail, self-check flow,
  pledge flow) are pushed on top of the stack from within tabs.
- **Context API (`AppContext`)** — small global state: onboarding status,
  the saved pledge, and a notifications toggle. No Redux/Zustand needed
  at this scale, but the same pattern would extend cleanly.
- **Mock data layer (`src/data/*.ts`)** — topics, helplines, centers,
  tips, and self-check questions are typed local arrays. Each file
  exports an interface (e.g. `Topic`, `Helpline`) so a real backend
  could later return the same shape and only `src/data/*.ts` would
  need to change to fetch calls — screens/components stay untouched.
- **`src/utils/storage.ts`** — wraps AsyncStorage with typed
  get/set/remove helpers and centralized keys, used for onboarding
  status, the saved pledge, last-shown tip, and notification prefs.
- **`src/utils/navigationHelpers.ts`** — safe wrappers around
  `Linking.openURL` for phone calls and external links, with fallback
  alerts if the action can't be completed.

All self-check and helpline screens include explicit non-diagnostic
disclaimers, and all content is written to inform and support rather
than instruct or glamorize.

## Project Structure

```
AntiDrugAwarenessApp/
  App.tsx
  app.json
  babel.config.js
  package.json
  tsconfig.json
  src/
    navigation/AppNavigator.tsx
    screens/
      OnboardingScreen.tsx
      HomeScreen.tsx
      LearnListScreen.tsx
      LearnDetailScreen.tsx
      SelfCheckScreen.tsx
      SelfCheckResultScreen.tsx
      HelplinesScreen.tsx
      PledgeScreen.tsx
      PledgeConfirmScreen.tsx
      DailyTipScreen.tsx
      AboutScreen.tsx
    components/
      AwarenessCard.tsx
      TopicCard.tsx
      HelplineCard.tsx
      PledgeForm.tsx
      TipCard.tsx
      Button.tsx
      Header.tsx
    data/
      topics.ts
      helplines.ts
      deAddictionCenters.ts
      tipsAndQuotes.ts
      selfCheckQuestions.ts
    context/AppContext.tsx
    utils/
      storage.ts
      navigationHelpers.ts
  assets/
```

## How to Run

1. **Install prerequisites** (once): Node.js 18+ and the Expo CLI (no
   global install needed — `npx` handles it).

2. **Open the project folder in VS Code**, then in the integrated
   terminal:

   ```bash
   cd AntiDrugAwarenessApp
   npm install
   ```

3. **Start the Expo dev server:**

   ```bash
   npx expo start
   ```

4. **Run it:**
   - **On your phone:** install the "Expo Go" app (iOS/Android), then
     scan the QR code shown in the terminal/browser.
   - **iOS Simulator** (Mac only, requires Xcode):
     ```bash
     npx expo start --ios
     ```
   - **Android Emulator** (requires Android Studio + a configured
     emulator):
     ```bash
     npx expo start --android
     ```
   - **Web browser** (quick preview, not all native APIs supported):
     ```bash
     npx expo start --web
     ```

## Notes

- All helpline numbers and center listings are **mock/sample data** —
  replace them with verified local resources before any real deployment.
- The self-check is explicitly non-diagnostic; the app states this on
  both the questionnaire and result screens.
- No paid APIs are used; all data is local, and everything (pledge,
  onboarding status, last tip) is stored on-device via AsyncStorage.
