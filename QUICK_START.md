# InvestConnect - Quick Start Guide

## 🚀 Your App is Ready for Android!

### Fastest Way to Run

```bash
# 1. Open Android Studio and start an emulator
# 2. In your terminal:
cd /Users/apple/Desktop/fyp/InvestConnect
npm run android
```

That's it! The app will build and launch automatically.

## Prerequisites Checklist

- ✅ Node.js installed
- ✅ npm dependencies installed
- ⚠️ Need: Android Studio with emulator OR physical Android device
- ⚠️ Need: Java JDK 17+

## Quick Setup (if not already done)

### 1. Install Android Studio
Download: https://developer.android.com/studio

### 2. Create Android Virtual Device (AVD)
1. Open Android Studio
2. Click "More Actions" → "Virtual Device Manager"
3. Click "Create Device"
4. Select a device (e.g., Pixel 5)
5. Download a system image (e.g., Android 13)
6. Finish and start the emulator

### 3. Configure Environment (Add to ~/.zshrc)
```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

Then reload:
```bash
source ~/.zshrc
```

## Running the App

### Option A: With Emulator
```bash
# Start emulator first (from Android Studio)
# Then:
cd /Users/apple/Desktop/fyp/InvestConnect
npm run android
```

### Option B: With Physical Device
```bash
# 1. Enable Developer Mode on phone (tap Build Number 7 times)
# 2. Enable USB Debugging
# 3. Connect via USB
# 4. Check connection:
adb devices

# 5. Run:
cd /Users/apple/Desktop/fyp/InvestConnect
npm run android
```

## Development Commands

| Command | What it does |
|---------|--------------|
| `npm start` | Start Metro bundler (JS server) |
| `npm run android` | Build and run app on Android |
| `npm run android -- --mode=release` | Build release version |
| `adb devices` | List connected devices |
| `adb logcat \| grep ReactNative` | View app logs |

## Troubleshooting

### "Command not found: adb"
Add Android SDK to PATH (see step 3 above)

### "No devices/emulators found"
Start an emulator or connect a device first

### App won't build
```bash
cd android
./gradlew clean
cd ..
npm start -- --reset-cache
npm run android
```

### Firebase not connecting
Check that `android/app/google-services.json` exists

## File Structure
```
InvestConnect/
├── android/           ← Native Android code
├── screens/          ← Your app screens
├── App.js            ← Main app
├── firebase.js       ← Firebase config
└── package.json      ← Dependencies
```

## What Changed from Expo?

✅ **Removed**: Expo SDK and dependencies
✅ **Added**: Native Android project
✅ **Updated**: Firebase (now using React Native Firebase)
✅ **Updated**: Image picker (now using react-native-image-picker)

## Getting Started Flow

```
1. Install Android Studio ✓
2. Create/Start Emulator ✓
3. cd /Users/apple/Desktop/fyp/InvestConnect
4. npm run android ✓
5. Wait for build (first time takes 2-5 mins)
6. App launches automatically!
```

## Need More Details?

See `SETUP_GUIDE.md` for complete documentation.

---

**Status**: ✅ Ready to run!
**Platform**: Android CLI
**Framework**: React Native 0.73.6
