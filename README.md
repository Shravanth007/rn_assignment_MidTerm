# City Pulse 🏙️

**City Pulse** is a premium, editorial-style local news application built with React Native and Expo. It delivers real-time updates, emergency alerts, and top stories in a visually immersive interface inspired by modern journalism apps.

![City Pulse Premium UI](assets/images/Screenshot.png)

## 📂 Project Structure

The project follows a scalable, modular architecture based on **Expo Router**, ensuring clear separation of concerns:

```text
city-pulse/
├── app/                  # File-based routing (Screens)
│   ├── (tabs)/           # Main tab navigation layouts
│   │   ├── index.tsx     # News Feed (Home)
│   │   ├── bookmarks.tsx # Saved Articles
│   │   └── emergency.tsx # Emergency Alerts
│   ├── article.tsx       # Article Viewer (WebView/Iframe)
│   └── _layout.tsx       # Root configuration
├── components/           # Reusable UI components
│   ├── NewsCard.tsx      # Main article display component
│   ├── EmergencyCard.tsx # Alert strip component
│   └── CitySelector.tsx  # Location picker modal
├── services/             # Business Logic
│   ├── api.ts            # NewsAPI integration
│   └── storage.ts        # AsyncStorage persistence
├── constants/            # Configuration & Static Data
└── types/                # TypeScript Interfaces
```

### Key Directories
*   **`app/`**: Defines the navigation structure. Files in `(tabs)` automatically create the bottom tab bar, while `article.tsx` handles the detailed view.
*   **`components/`**: Pure UI components that receive data via props. They are styled to be responsive and modular.
*   **`services/`**: centralized logic modules. `api.ts` handles all network requests (fetching, error handling). `storage.ts` manages the user's bookmarks and city preferences locally.

## ✨ Key Features

- **📍 Localized News Feed**: Select your city to instantly fetch relevant top stories.
- **🚨 Emergency Alerts**: A dedicated section for critical color-coded local alerts.
- **🔖 Bookmarks**: Persist important articles to your reading list.
- **🌐 Cross-Platform**: Runs natively on iOS/Android and falls back to standard web technologies on browsers.

## 🛠️ Technology Stack

*   **Framework**: React Native (Expo SDK 54)
*   **Language**: TypeScript
*   **Navigation**: Expo Router
*   **State Management**: React Hooks (`useState`, `useEffect`)
*   **Data**: NewsAPI.org & AsyncStorage

## 🚀 Getting Started

1.  **Clone the repository**
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Start the server**:
    ```bash
    npx expo start
    ```
4.  **Run on device**:
    *   Press `a` for Android Emulator
    *   Press `i` for iOS Simulator
    *   Press `w` for Web Browser

## 📱 Platform Notes

*   **Web Support**: The app implements a platform-specific check to render an `<iframe>` on web builds instead of the native WebView, ensuring stability across all devices.
