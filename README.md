# Scheduling Platform - Mobile App

A clean, modern React Native application for booking and managing appointments with service providers.

## 🚀 Key Features
- **User Authentication**: Secure Login and Registration with local persistence.
- **Provider Discovery**: Browse service providers across multiple categories (Health, Tech, Home Services, etc.).
- **Smart Search & Filter**: Find the right professional by name, specialty, or category.
- **Real-time Scheduling**: Select available time slots and book appointments instantly.
- **Appointment Management**: View all upcoming bookings and cancel them if necessary.
- **Premium UI/UX**: Modern, responsive design using custom components and premium iconography.

## 🛠️ Tech Stack
- **Framework**: React Native (via Expo SDK 54)
- **Navigation**: React Navigation (Stack & Tab)
- **State Management**: React Context API
- **Storage**: AsyncStorage
- **Icons**: Lucide React Native
- **Design**: Vanilla StyleSheet (Modern CSS-in-JS)

## 📁 Project Structure
```text
src/
├── context/      # Auth and Booking state management
├── data/         # Mock data for providers and categories
├── navigation/   # App navigation configuration
├── screens/      # All application screens
└── utils/        # Helper functions (if any)
```

## 📦 Setting Up the Project

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Expo Go app on your Android/iOS device

### Installation
1. Extract the source code and navigate to the project directory:
   ```bash
   cd scheduling-platform
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npx expo start
   ```
4. Scan the QR code with your **Expo Go** app to run the application on your device.

### Building for Production (Android APK)
To generate an APK for testing, you can use EAS Build:
```bash
npx eas build -p android --profile preview
```

## 📝 Assumptions & Notes
- **Authentication**: For this assignment, authentication is handled locally using `AsyncStorage`. Any email/password combination will "log in" the user in this mock version.
- **Data Persistence**: All bookings and profile data are stored on the device's local storage.
- **Images**: Provider profile images are sourced from Unsplash for demonstration purposes.

---
*Good luck with the assignment!*
