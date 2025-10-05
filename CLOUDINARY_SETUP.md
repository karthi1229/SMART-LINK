# Cloudinary Setup Guide

## 1. Cloudinary Configuration

You need to update the following files with your actual Cloudinary credentials:

### Update `src/config/cloudinary.js`:
```javascript
cloudinary.config({
  cloud_name: 'YOUR_CLOUD_NAME', // Get this from your Cloudinary dashboard
  api_key: '367377494514843',
  api_secret: '5CZF-WDDaT0bit9aolUrnrvI45A',
  secure: true
});
```

### Update `src/utils/imageUpload.js`:
Replace `your_cloud_name` with your actual cloud name in the upload URL:
```javascript
const response = await fetch(
  `https://api.cloudinary.com/v1_1/YOUR_CLOUD_NAME/image/upload`,
  // ... rest of the code
);
```

Also replace `your_upload_preset` with your actual upload preset name:
```javascript
formData.append('upload_preset', 'YOUR_UPLOAD_PRESET_NAME');
```

## 2. Setting up Upload Preset in Cloudinary

1. Go to your Cloudinary dashboard
2. Navigate to Settings > Upload
3. Create a new upload preset:
   - Name: `room_images` (or any name you prefer)
   - Signing Mode: `Unsigned` (for client-side uploads)
   - Folder: `smartlink/rooms` (optional)
4. Save the preset

## 3. Mobile Development Setup

### To fix the localhost browser issue:

1. **Install Expo Go app** on your Android device from Google Play Store

2. **Use the mobile start script**:
   ```bash
   npm run start:mobile
   ```
   This will start Expo with tunnel mode for better mobile connectivity.

3. **Alternative method**:
   ```bash
   npx expo start --tunnel
   ```

4. **Scan the QR code** with your Android device using the Expo Go app

### If you still have issues:

1. Make sure your computer and phone are on the same WiFi network
2. Try using the tunnel mode: `npx expo start --tunnel`
3. Check your firewall settings
4. Try using your computer's IP address instead of localhost

## 4. Features Implemented

✅ **Image Upload for Rooms**: Users can now add custom images to rooms
✅ **Camera & Gallery Support**: Users can take photos or select from gallery
✅ **Cloudinary Integration**: Images are stored in Cloudinary cloud
✅ **Image Display**: Both local and Cloudinary images are properly displayed
✅ **Upload Progress**: Shows loading indicator during upload
✅ **Error Handling**: Proper error messages for failed uploads

## 5. Usage

1. Click the "+" button to add a new room
2. Enter room name
3. Tap "Pick Image" to select an image
4. Choose between Camera or Gallery
5. Image will be uploaded to Cloudinary automatically
6. Save the room

## 6. File Structure

```
src/
├── config/
│   └── cloudinary.js          # Cloudinary configuration
├── utils/
│   └── imageUpload.js         # Image upload utilities
app/
├── add-room.js               # Updated with Cloudinary integration
└── home.js                   # Updated to display Cloudinary images
```

## 7. Next Steps

1. Update the cloud name and upload preset in the configuration files
2. Test the image upload functionality
3. The same pattern can be extended for profile images and device images

