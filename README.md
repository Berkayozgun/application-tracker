# Application Tracker (Premium Edition)

[![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-1B1F23?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Async Storage](https://img.shields.io/badge/Async_Storage-4E4E4E?style=for-the-badge&logo=databricks&logoColor=white)](https://react-native-async-storage.github.io/async-storage/)

A professional, product-focused mobile application built to streamline the job application process. Featuring a sophisticated **"Dark Slate Navy"** design system, native interactive gestures, and gamified success tracking, this app is designed for high-performance job seeking.

---

## ✨ Key Features

-   📊 **Analytics Dashboard:** A real-time command center providing a 2x2 grid breakdown of total applications, active processes, offers, and your success rate percentage.
-   👆 **Native Swipe Gestures:** Intuitive Swipe-to-Delete and Swipe-to-Update (Interview/Offer shortcuts) actions powered by `react-native-gesture-handler` for rapid list management.
-   📳 **Haptic Feedback:** Professional tactile responses using `expo-haptics` provide physical confirmation for crucial actions like deleting or updating status.
-   🎉 **Gamified Success:** Celebrate your wins with a high-performance confetti explosion using `react-native-confetti-cannon` whenever a job offer is received.
-   🔍 **Advanced Filtering:** Lightning-fast real-time search across companies/roles combined with horizontal scrollable status chips (All, Applied, Interviewing, Offer, Rejected).
-   🚀 **Onboarding Flow:** A personalized welcome experience that greets users and captures their preferences via a persistent state management system.
-   🎨 **Centralized Design System:** Built on a custom theme (`src/theme.ts`) that ensures visual consistency with advanced typography and spacing rules.

---

## 📸 Visual Showcase

### App Walkthrough
![App Demo](./assets/demo.gif)

| Welcome & Onboarding | Smart Dashboard | Application Details |
| :---: | :---: | :---: |
| ![Onboarding](./assets/screenshots/onboarding.png) | ![Home](./assets/screenshots/home.png) | ![Detail](./assets/screenshots/detail.png) |

---

## 🏗 Technical Stack

This project is engineered with modern mobile technologies for maximum performance and user delight:

-   **Core:** React Native, Expo (SDK 54), TypeScript
-   **Navigation:** Expo Router (File-based routing)
-   **Animations:** `react-native-reanimated` (Layout transitions & entering animations)
-   **Gestures:** `react-native-gesture-handler` (Native swipe interactions)
-   **Feedback:** `expo-haptics` (Tactile system responses)
-   **Visual Effects:** `react-native-confetti-cannon` (Success celebration)
-   **Persistence:** `@react-native-async-storage/async-storage`

---

## 🏗 Technical Architecture

### 1. Centralized Design (`src/theme.ts`)
The entire visual identity is driven by a single point of truth. Colors, spacing, border radiuses, and shadow profiles are managed through a typed theme object, allowing for effortless UI updates and thematic consistency.

### 2. Global State Management (`Context API`)
The `ApplicationProvider` manages the lifecycle of the application state. It coordinates complex data operations, including UUID generation, formatted date handling, and multi-key storage synchronization, exposing them via the custom `useApplications` hook.

### 3. Modern Navigation (`Expo Router`)
Leveraging file-based routing to handle complex transition states, including conditional redirects between the Onboarding flow and the Main application stack.

---

## ⚙️ Installation & Setup

Ensure you have [Node.js](https://nodejs.org/) and [Expo CLI](https://docs.expo.dev/get-started/installation/) installed.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/application-tracker-premium.git
   cd application-tracker-premium
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Launch the development server:**
   ```bash
   npx expo start
   ```

4. **Connect your device:**
   Scan the QR code in the terminal with the **Expo Go** app or press `i`/`a` to launch a simulator.

---

## 👨‍💻 Developer Note
This project was developed with a **Product-Minded Engineering** philosophy, shifting focus from mere functionality to perceived quality and user emotional resonance. Every interaction, from a swipe to a haptic vibration, is designed to make the job search feel productive and rewarding.

Built with ❤️ for professional job seekers.
