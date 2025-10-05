const { exec } = require('child_process');

console.log('Starting Expo development server for mobile...');
console.log('Make sure you have:');
console.log('1. Expo Go app installed on your Android device');
console.log('2. Your device and computer are on the same WiFi network');
console.log('3. Expo CLI is installed globally: npm install -g @expo/cli');

// Start Expo with tunnel mode for better mobile connectivity
exec('npx expo start --tunnel', (error, stdout, stderr) => {
  if (error) {
    console.error(`Error: ${error}`);
    return;
  }
  console.log(stdout);
  console.error(stderr);
});

