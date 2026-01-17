# My Todo App

A simple, stable, production-ready **ToDo List mobile app** built with **React Native (Expo Managed Workflow)**. This app stores all data locally on the device using AsyncStorage - no backend required.

## Features

- ✅ Create, edit, and delete todos
- ✅ Mark todos as completed/incomplete
- ✅ View todo details with full description
- ✅ Home screen shows latest 5 todos
- ✅ All Todos screen with search, filter, and sort
- ✅ Light/Dark theme toggle (persisted)
- ✅ Multi-language support (English, Arabic, French, Spanish, German)
- ✅ RTL support for Arabic
- ✅ Confirmation modals for destructive actions
- ✅ Reset all data option

## Tech Stack

- **React Native** with **Expo Managed Workflow**
- **Expo Router** for file-based navigation
- **AsyncStorage** for local data persistence
- **i18n-js** for internationalization
- **react-native-localize** for locale detection

## Project Structure

```
MyTodoApp/
├── app/                      # Expo Router screens
│   ├── _layout.js           # Root layout with tab navigation
│   ├── index.js             # Home screen (latest 5 todos)
│   ├── all.js               # All Todos screen
│   └── settings.js          # Settings screen
├── src/
│   ├── components/
│   │   ├── ModalConfirm.js  # Confirmation dialog
│   │   ├── SearchBar.js     # Search input with debounce
│   │   ├── Toast.js         # Toast notifications
│   │   ├── TodoCard.js      # Todo item card
│   │   ├── TodoDetailModal.js # View todo details
│   │   └── TodoForm.js      # Create/Edit todo form
│   ├── context/
│   │   └── AppContext.js    # Global state management
│   ├── i18n/
│   │   ├── index.js         # i18n configuration
│   │   └── translations.js  # All translations
│   ├── services/
│   │   └── storage.js       # AsyncStorage helpers
│   └── theme/
│       └── theme.js         # Light/Dark theme colors
├── assets/
│   └── images/
├── app.json                 # Expo configuration
├── eas.json                 # EAS Build configuration
└── package.json
```

## Data Storage

All data is stored locally using AsyncStorage with the following keys:

| Key | Description | Type |
|-----|-------------|------|
| `@MyTodoApp:todos` | Array of todo objects | JSON string |
| `@MyTodoApp:theme` | Theme preference | "light" or "dark" |
| `@MyTodoApp:locale` | Language preference | "en", "ar", "fr", "es", "de" |

### Todo Object Schema

```javascript
{
  id: string,           // UUID
  title: string,        // Required
  description: string,  // Optional
  createdAt: string,    // ISO 8601 date
  completed: boolean    // Default: false
}
```

## How to Run Locally

### Prerequisites

- Node.js 20.18.0 or higher
- npm (latest stable)
- Expo Go app on your device

### Steps

1. **Install dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Start the development server:**
   ```bash
   npx expo start
   ```

3. **Run on your device:**
   - Scan the QR code with Expo Go (Android) or Camera app (iOS)

## How to Build with EAS

### Setup

1. **Login to Expo:**
   ```bash
   npx eas-cli login
   ```

2. **Configure EAS:**
   ```bash
   eas build:configure
   ```

### Build APK (for testing)

```bash
eas build --platform android --profile preview
```

### Build AAB (for Play Store)

```bash
eas build --platform android --profile production
```

### Submit to Play Store

```bash
eas submit --platform android
```

## Supported Languages

| Code | Language | Direction |
|------|----------|-----------|
| en | English | LTR |
| ar | Arabic | RTL |
| fr | French | LTR |
| es | Spanish | LTR |
| de | German | LTR |

### How to Add a New Language

1. Add translations to `src/i18n/translations.js`
2. Add the language to the `languageNames` object
3. If RTL, add the code to `rtlLanguages` array
4. Add the language option in `app/settings.js`

## Testing Notes

### Delete Flow
1. Tap the trash icon on any todo card
2. Confirmation modal appears: "Are you sure you want to permanently delete this todo?"
3. Tap "Delete" to confirm or "Cancel" to abort
4. Toast message "Todo deleted" appears on success

### Reset Data Flow
1. Go to Settings screen
2. Tap "Reset All Data" (red button)
3. Confirmation modal appears with warning message
4. Tap "Reset" to confirm
5. All todos, theme, and language preferences are cleared
6. Toast message "All data reset" appears

### Language Switching
1. Go to Settings screen
2. Tap on "Language" row
3. Select a language from the expanded list
4. App text updates immediately
5. For Arabic: RTL layout is applied (may require app restart)

### Theme Switching
1. Go to Settings screen
2. Tap "Light" or "Dark" button
3. Theme changes immediately
4. Preference is persisted across app restarts

## Checklist

- [x] Runs on Expo Go
- [x] Supports RTL for Arabic
- [x] Saves/loads from AsyncStorage
- [x] Shows confirmation modals on Delete
- [x] Shows confirmation modal on Reset
- [x] Ready for EAS build to APK/AAB
- [x] All texts are translatable
- [x] Theme preference persists
- [x] Language preference persists

## License

MIT License
