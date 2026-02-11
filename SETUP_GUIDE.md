# InvestConnect - React Native CLI Setup Guide

## ✅ Migration Complete!

Your app has been successfully migrated from Expo to React Native CLI. This guide will help you build and run your app on Android.

## Prerequisites

Before running the app, ensure you have:

1. **Node.js** (v18 or higher) - Already installed ✓
2. **Java Development Kit (JDK)** - Version 17 or higher
3. **Android Studio** with:
   - Android SDK
   - Android SDK Platform 34
   - Android Virtual Device (AVD) or physical Android device

## Installation Steps

### 1. Verify JDK Installation

```bash
java -version
```

If not installed, download from: https://adoptium.net/

### 2. Install/Verify Android Studio

Download from: https://developer.android.com/studio

During installation, ensure these are selected:
- Android SDK
- Android SDK Platform
- Android Virtual Device

### 3. Set Environment Variables

Add to your `~/.zshrc` or `~/.bash_profile`:

```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

Then run:
```bash
source ~/.zshrc  # or source ~/.bash_profile
```

### 4. Install Dependencies (Already Done ✓)

Dependencies have been installed. If you need to reinstall:

```bash
cd /Users/apple/Desktop/fyp/InvestConnect
npm install
```

## Running the App

### Method 1: Using Android Emulator

1. **Start Android Emulator** from Android Studio:
   - Open Android Studio
   - Click "Device Manager" 
   - Create a new AVD or start an existing one

2. **Run the app**:
   ```bash
   cd /Users/apple/Desktop/fyp/InvestConnect
   npm run android
   ```

### Method 2: Using Physical Device

1. **Enable Developer Mode** on your Android device:
   - Go to Settings → About Phone
   - Tap "Build Number" 7 times

2. **Enable USB Debugging**:
   - Go to Settings → Developer Options
   - Enable "USB Debugging"

3. **Connect device via USB** and verify:
   ```bash
   adb devices
   ```

4. **Run the app**:
   ```bash
   cd /Users/apple/Desktop/fyp/InvestConnect
   npm run android
   ```

## Development Workflow

### Start Metro Bundler (in one terminal):
```bash
npm start
```

### Run on Android (in another terminal):
```bash
npm run android
```

### Clean Build (if issues occur):
```bash
cd android
./gradlew clean
cd ..
npm start -- --reset-cache
npm run android
```

## Key Changes Made

### 1. Package Dependencies
- ✅ Removed: Expo dependencies (expo, expo-image-picker, etc.)
- ✅ Added: React Native Firebase (@react-native-firebase/*)
- ✅ Added: react-native-image-picker
- ✅ Added: react-native-dotenv for environment variables

### 2. Firebase Configuration
- ✅ Migrated from Firebase Web SDK to React Native Firebase
- ✅ `google-services.json` placed in `android/app/`
- ✅ Updated all Firebase imports in:
  - `firebase.js`
  - `App.js`
  - `screens/UploadScreen.js`

### 3. Android Native Files Created
- ✅ `android/build.gradle`
- ✅ `android/app/build.gradle`
- ✅ `android/settings.gradle`
- ✅ `android/gradle.properties`
- ✅ `android/app/src/main/AndroidManifest.xml`
- ✅ `android/app/src/main/java/com/investconnect/MainActivity.kt`
- ✅ `android/app/src/main/java/com/investconnect/MainApplication.kt`
- ✅ Android resources (strings.xml, styles.xml)
- ✅ App icons

### 4. Configuration Files
- ✅ `index.js` - Entry point for React Native CLI
- ✅ `metro.config.js` - Metro bundler configuration
- ✅ `babel.config.js` - Updated for React Native CLI
- ✅ `.env` - Environment variables (removed EXPO_PUBLIC_ prefix)

## Troubleshooting

### Issue: "SDK location not found"
**Solution**: Create `android/local.properties`:
```properties
sdk.dir=/Users/apple/Library/Android/sdk
```

### Issue: "JAVA_HOME is not set"
**Solution**: Add to `~/.zshrc`:
```bash
export JAVA_HOME=$(/usr/libexec/java_home)
```

### Issue: "Unable to load script"
**Solution**: 
```bash
npm start -- --reset-cache
```

### Issue: Build fails with dependency errors
**Solution**:
```bash
cd android
./gradlew clean
cd ..
rm -rf node_modules
npm install
npm run android
```

### Issue: Firebase not working
**Solution**: Verify `google-services.json` is in `android/app/` directory

## Project Structure

```
InvestConnect/
├── android/                 # Android native code
│   ├── app/
│   │   ├── build.gradle    # App-level Gradle config
│   │   ├── google-services.json  # Firebase config
│   │   └── src/main/
│   │       ├── AndroidManifest.xml
│   │       ├── java/com/investconnect/
│   │       └── res/
│   ├── build.gradle        # Project-level Gradle config
│   └── settings.gradle
├── screens/                # React Native screens
├── navigation/             # Navigation components
├── assets/                 # Images and resources
├── App.js                  # Main app component
├── index.js               # Entry point
├── firebase.js            # Firebase configuration
├── package.json           # Dependencies
├── metro.config.js        # Metro bundler config
├── babel.config.js        # Babel configuration
└── .env                   # Environment variables
```

## Useful Commands

| Command | Description |
|---------|-------------|
| `npm start` | Start Metro bundler |
| `npm run android` | Build and run on Android |
| `npm run lint` | Run ESLint |
| `npm test` | Run tests |
| `adb devices` | List connected devices |
| `adb logcat` | View Android logs |

## Firebase Features Available

✅ Authentication (Email/Password)
✅ Firestore Database
✅ Storage (Image uploads)

All Firebase features are configured and ready to use!

## Next Steps

1. Connect an Android device or start an emulator
2. Run `npm run android`
3. Test all features (login, image upload, chat, etc.)
4. Check logs for any Firebase connection issues

## Need Help?

- React Native Docs: https://reactnavigation.org/
- React Native Firebase: https://rnfirebase.io/
- Android Debug: `adb logcat | grep ReactNative`

---

**Status**: ✅ Ready to run on Android!
