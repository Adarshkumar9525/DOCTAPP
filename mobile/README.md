# 📱 DoctApp — Mobile Application (React Native / Expo)

This mobile app is built using **React Native with Expo**, directly connecting to your existing Node.js / Express / MongoDB backend.

---

## 🚀 Features Included in the Mobile App

1. **Home Screen (`HomeScreen.js`)**:
   - Greeting & patient profile badge
   - Gemini AI Symptom Checker hero card
   - Specialty quick selector (General Physician, Gynecologist, Dermatologist, Pediatrician, Neurologist, Gastroenterologist)
   - Top doctors directory with real-time consultation fees & availability

2. **Doctors Directory (`DoctorsScreen.js`)**:
   - Live search by doctor name or medical field
   - Specialty category horizontal pill filters
   - Doctor experience, availability status, and consultation fees

3. **Booking Consultation (`AppointmentDetailScreen.js`)**:
   - Full doctor profile, qualifications & bio
   - 7-day live calendar with 30-minute slot availability checking
   - Direct appointment confirmation connected to backend database

4. **AI Medical Assistant (`SymptomCheckerScreen.js`)**:
   - Powered by Google Gemini AI via your backend `/api/ai/symptom-check`
   - Returns preliminary triage, conditions, next steps, and warning signs
   - Direct 1-tap specialist referral button

5. **My Appointments (`AppointmentsScreen.js`)**:
   - Shows all active, completed, or cancelled bookings
   - In-app appointment cancellation with automatic slot release
   - Payment status badge

6. **Authentication & Profile (`ProfileScreen.js`)**:
   - JWT Login & Registration
   - Persistent token storage via `@react-native-async-storage/async-storage`
   - Patient info (gender, phone, date of birth) & Logout

---

## 🛠️ How to Run the Mobile App

### 1. Ensure Backend is Running
In your terminal:
```bash
cd backend
npm run server
```

### 2. Configure Backend API URL
Check [`mobile/src/config.js`](file:///d:/projectmern/doctapp/mobile/src/config.js):
- **On Physical Mobile Device via Expo Go**: Use your PC's Wi-Fi IP (already configured: `http://192.168.29.188:4000`).
- **On Android Emulator**: Use `http://10.0.2.2:4000`.
- **On Production**: Change to `https://doctapp-nz5t.onrender.com`.

### 3. Start the Expo Development Server
In a new terminal window:
```bash
cd mobile
npx expo start
```

### 4. Open on Your Phone
1. Install **Expo Go** from Google Play Store (Android) or App Store (iOS).
2. Scan the QR code displayed in your terminal.
3. The DoctApp mobile application will load instantly on your phone with live reload!

---

## 📦 Generating an Android APK

When you are ready to produce a standalone `.apk` for distribution or Play Store submission:
```bash
cd mobile
npx eas-cli build -p android --profile preview
```
