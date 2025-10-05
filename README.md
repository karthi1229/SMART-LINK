# SmartLink 🏠

A comprehensive smart home management mobile application built with React Native and Expo. SmartLink allows users to manage their smart home devices, monitor energy consumption, and control appliances across different rooms in their home.

## ✨ Features

- **Smart Home Management**: Add and manage rooms and appliances
- **Real-time Weather Integration**: Get current weather conditions and forecasts
- **User Authentication**: Secure login and registration with Firebase
- **Room-based Organization**: Organize devices by rooms (Kitchen, Bedroom, Bathroom, etc.)
- **Device Control**: Control various smart home devices
- **Energy Monitoring**: Track and monitor energy consumption
- **Responsive Design**: Works seamlessly on Android, iOS, and Web
- **Dark/Light Theme**: Theme support for better user experience
- **Image Upload**: Upload room and device images using Cloudinary integration

## 🚀 Tech Stack

- **Framework**: React Native with Expo
- **Routing**: Expo Router (file-based routing)
- **Authentication**: Firebase Authentication
- **Database**: Firebase Firestore
- **Image Storage**: Cloudinary
- **Weather API**: OpenWeatherMap API
- **Styling**: React Native StyleSheet with custom themes
- **State Management**: React Context API
- **Icons**: Expo Vector Icons

## 📱 Screenshots

The app includes screens for:
- Home Dashboard with weather and room overview
- Room management (Add/Edit rooms)
- Device management (Add/Edit appliances)
- User profile and settings
- Statistics and energy monitoring
- Authentication (Login/Register)

## 🛠️ Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- Firebase account
- Cloudinary account (for image uploads)
- OpenWeatherMap API key

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/SmartLink.git
cd SmartLink
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Setup

#### Firebase Configuration
1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Authentication and Firestore Database
3. Update `src/config/firebase.js` with your Firebase configuration

#### Cloudinary Setup
1. Create a Cloudinary account at [Cloudinary](https://cloudinary.com/)
2. Update `src/config/cloudinary.js` with your Cloudinary credentials

#### Weather API Setup
1. Get an API key from [OpenWeatherMap](https://openweathermap.org/api)
2. Update `src/config/weather.js` with your API key

### 4. Run the Application

```bash
# Start the development server
npx expo start

# Or use the custom script
npm run start:mobile
```

## 📱 Platform Support

- **Android**: Native Android app
- **iOS**: Native iOS app  
- **Web**: Progressive Web App

## 🏗️ Project Structure

```
SmartLink/
├── app/                    # App screens (file-based routing)
│   ├── home.js            # Main dashboard
│   ├── login.js           # Authentication
│   ├── add-room.js        # Room management
│   ├── add-appliance.js   # Device management
│   └── ...
├── src/
│   ├── components/        # Reusable components
│   ├── config/           # Configuration files
│   ├── context/          # React Context providers
│   ├── theme/            # Theme configuration
│   └── utils/            # Utility functions
├── assets/               # Images, fonts, and static assets
└── scripts/              # Build and utility scripts
```

## 🔧 Available Scripts

```bash
npm start              # Start Expo development server
npm run start:mobile   # Start with mobile-specific settings
npm run android        # Run on Android
npm run ios           # Run on iOS  
npm run web           # Run on Web
npm run lint          # Run ESLint
npm run reset-project # Reset to blank project template
```

## 🔐 Security Notes

- Firebase configuration is included for development. For production, consider using environment variables
- API keys should be stored securely and not committed to version control
- Implement proper error handling and validation for production use

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Praveen** - [@praveen1229](https://github.com/praveen1229)

## 🙏 Acknowledgments

- [Expo](https://expo.dev/) for the amazing development platform
- [Firebase](https://firebase.google.com/) for backend services
- [Cloudinary](https://cloudinary.com/) for image management
- [OpenWeatherMap](https://openweathermap.org/) for weather data

---

Made with ❤️ using React Native and Expo
