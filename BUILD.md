# Build Guide - Money Tracker App

**App Name:** money tracker created by mashady  
**Package:** com.mashady.moneytracker  
**Version:** 1.0.0

---

## 📋 Prerequisites

Before building the app, ensure you have the following installed:

### Required Software:
- **Node.js** (v18 or later) - [Download](https://nodejs.org/)
- **npm** or **yarn** (comes with Node.js)
- **Git** (for version control)

### For Android Development:
- **Android Studio** - [Download](https://developer.android.com/studio)
- **Android SDK** (installed via Android Studio)
- **Java JDK 11+** (for local builds)

### For iOS Development (macOS only):
- **Xcode** (latest version) - [Download from App Store](https://apps.apple.com/us/app/xcode/id497799835)
- **CocoaPods** - `sudo gem install cocoapods`

### For Testing on Physical Devices:
- **Expo Go** app installed on your device
  - [Android Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
  - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)

---

## 🚀 Quick Start (Development)

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm start
# or
expo start
```

This will:
- Start the Metro bundler
- Open Expo DevTools in your browser
- Display a QR code for testing on physical devices

### 3. Run on Specific Platform

**Android:**
```bash
npm run android
# or press 'a' in the terminal
```

**iOS:**
```bash
npm run ios
# or press 'i' in the terminal
```

**Web:**
```bash
npm run web
# or press 'w' in the terminal
```

**Physical Device:**
- Scan the QR code with:
  - **Android:** Expo Go app
  - **iOS:** Camera app (opens Expo Go automatically)

---

## 🏗️ Building for Production

### Option 1: EAS Build (Recommended - Cloud Build)

EAS Build handles certificates, signing, and builds your app in the cloud.

#### Setup:

1. **Install EAS CLI:**
   ```bash
   npm install -g eas-cli
   ```

2. **Login to Expo:**
   ```bash
   eas login
   ```

3. **Configure Project:**
   ```bash
   eas build:configure
   ```

#### Build Commands:

**Android APK (for testing/distribution):**
```bash
eas build --platform android --profile preview
```

**Android AAB (for Google Play Store):**
```bash
eas build --platform android --profile production
```

**iOS (requires Apple Developer account):**
```bash
eas build --platform ios --profile production
```

**Both Platforms:**
```bash
eas build --platform all --profile production
```

#### Build Profiles:

Create an `eas.json` file to customize build profiles:

```json
{
  "build": {
    "preview": {
      "android": {
        "buildType": "apk"
      }
    },
    "production": {
      "android": {
        "buildType": "app-bundle"
      }
    }
  }
}
```

---

### Option 2: Local Build

Build the app locally on your machine.

#### Android Local Build:

1. **Ensure Android Studio is installed and configured**

2. **Run local build:**
   ```bash
   npx expo run:android
   ```

   This will:
   - Build the native Android project
   - Install the app on connected device/emulator
   - Start the Metro bundler

#### iOS Local Build (macOS only):

1. **Install CocoaPods dependencies:**
   ```bash
   cd ios
   pod install
   cd ..
   ```

2. **Run local build:**
   ```bash
   npx expo run:ios
   ```

   This will:
   - Build the native iOS project
   - Install the app on simulator/device
   - Start the Metro bundler

---

## 📱 App Configuration

### App Details (app.json):

- **Name:** money tracker created by mashady
- **Slug:** money-tracker-by-mashady
- **Package:** com.mashady.moneytracker
- **Icon:** `./assets/mtappicon.png`
- **Scheme:** moneytracker

### Key Features:

- ✅ Add income/expense transactions
- ✅ View total balance
- ✅ Transaction history (newest first)
- ✅ Local data persistence (AsyncStorage)
- ✅ Dark mode support
- ✅ Modern UI with themed components

---

## 🔧 Troubleshooting

### Common Issues:

#### 1. **Metro Bundler Cache Issues**

Clear cache and restart:
```bash
npx expo start --clear
```

#### 2. **Node Modules Issues**

Reinstall dependencies:
```bash
rm -rf node_modules
npm install
```

#### 3. **Android Build Errors**

- Ensure Android Studio is installed
- Check that `ANDROID_HOME` environment variable is set
- Verify Java JDK is installed: `java -version`

#### 4. **iOS Build Errors (macOS)**

- Ensure Xcode is installed and updated
- Run `pod install` in the `ios` directory
- Check that CocoaPods is installed: `pod --version`

#### 5. **EAS Build GraphQL Errors**

- Check internet connection
- Verify Expo login: `eas whoami`
- Try logging out and back in: `eas logout && eas login`
- Check Expo status: https://status.expo.dev

#### 6. **App Icon Not Showing**

- Ensure icon is 1024x1024 pixels
- Clear build cache: `npx expo start --clear`
- Rebuild the app

#### 7. **AsyncStorage Not Working**

- Ensure `@react-native-async-storage/async-storage` is installed
- Check that the app has proper permissions
- Clear app data and reinstall

---

## 📦 Project Structure

```
StickerSmash/
├── app/
│   ├── index.js          # Home screen
│   ├── add.js            # Add transaction screen
│   └── _layout.tsx       # Root layout
├── components/
│   ├── BalanceCard.js
│   ├── TransactionItem.js
│   └── themed-text-input.js
├── context/
│   └── TransactionContext.js
├── storage/
│   └── transactions.js
├── assets/
│   └── mtappicon.png
├── app.json
└── package.json
```

---

## 🧪 Testing

### Development Testing:

1. **Start the app:**
   ```bash
   npm start
   ```

2. **Test on device:**
   - Scan QR code with Expo Go
   - Test all features (add, view, delete transactions)

3. **Test on emulator/simulator:**
   ```bash
   npm run android  # or npm run ios
   ```

### Production Testing:

1. **Build preview version:**
   ```bash
   eas build --platform android --profile preview
   ```

2. **Download and install APK on device**

3. **Test all functionality before production build**

---

## 📝 Useful Commands

```bash
# Start development server
npm start

# Start with cleared cache
npx expo start --clear

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run on Web
npm run web

# Lint code
npm run lint

# Check Expo CLI version
npx expo --version

# Check EAS CLI version
eas --version

# View EAS build status
eas build:list

# Download build
eas build:download
```

---

## 🔐 Signing & Certificates

### Android:

- **EAS Build:** Automatically manages keystores
- **Local Build:** Requires manual keystore setup

### iOS:

- **EAS Build:** Requires Apple Developer account ($99/year)
- **Local Build:** Requires Xcode and Apple Developer account

---

## 📚 Additional Resources

- [Expo Documentation](https://docs.expo.dev/)
- [EAS Build Documentation](https://docs.expo.dev/build/introduction/)
- [React Native Documentation](https://reactnative.dev/)
- [Expo Router Documentation](https://docs.expo.dev/router/introduction/)

---

## 🎯 Next Steps

1. ✅ Test the app thoroughly on physical devices
2. ✅ Build preview version for testing
3. ✅ Set up app store accounts (Google Play, App Store)
4. ✅ Build production version
5. ✅ Submit to app stores

---

**Created by:** mashady  
**Last Updated:** 2024

