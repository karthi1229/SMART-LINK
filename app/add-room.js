// app/add-room.js
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { pickImage, takePhoto, uploadImageToCloudinary } from '../src/utils/imageUpload';

export default function AddRoom() {
  const [name, setName] = useState('');
  const [imageUri, setImageUri] = useState(null);
  const [cloudinaryUrl, setCloudinaryUrl] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const router = useRouter();

  const handleImageSelection = async () => {
    Alert.alert(
      'Select Image',
      'Choose how you want to add an image',
      [
        { text: 'Camera', onPress: handleTakePhoto },
        { text: 'Gallery', onPress: handlePickImage },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  const handleTakePhoto = async () => {
    const result = await takePhoto();
    if (result) {
      setImageUri(result.uri);
      await uploadImage(result.uri);
    }
  };

  const handlePickImage = async () => {
    const result = await pickImage();
    if (result) {
      setImageUri(result.uri);
      await uploadImage(result.uri);
    }
  };

  const uploadImage = async (uri) => {
    setIsUploading(true);
    try {
      const cloudinaryUrl = await uploadImageToCloudinary(uri);
      setCloudinaryUrl(cloudinaryUrl);
      console.log('Image uploaded successfully:', cloudinaryUrl);
    } catch (error) {
      console.error('Upload failed:', error);
      Alert.alert('Upload Failed', 'Failed to upload image. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const saveRoom = async () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter a room name');
      return;
    }

    try {
      // Get existing user rooms from storage
      const existingUserRooms = await AsyncStorage.getItem('user_rooms');
      const userRooms = existingUserRooms ? JSON.parse(existingUserRooms) : [];

      // Create new room with proper structure matching home.js
      const newRoom = {
        id: `user-${Date.now()}`, // Unique ID for user-added rooms
        name: name.trim(),
        icon: "🏠", // Default icon
        image: cloudinaryUrl || require('../assets/Rooms/bedroom.jpg'), // Fallback to default image
        devices: [],
        isDefault: false,
        createdAt: new Date().toISOString()
      };

      // Add new room to the list
      userRooms.push(newRoom);

      // Save updated user rooms list
      await AsyncStorage.setItem('user_rooms', JSON.stringify(userRooms));

      Alert.alert('Success', 'Room added successfully!', [
        { text: 'OK', onPress: () => router.back() }
      ]);
    } catch (error) {
      console.error('Error saving room:', error);
      Alert.alert('Error', 'Failed to save room. Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Room</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Room Name</Text>
        <TextInput 
          value={name} 
          onChangeText={setName} 
          placeholder="e.g., Bedroom" 
          placeholderTextColor="#666" 
          style={styles.input} 
        />

        <Text style={[styles.label, {marginTop:16}]}>Background Image</Text>
        <TouchableOpacity onPress={handleImageSelection} style={styles.imagePicker}>
          {imageUri ? (
            <Image source={{ uri: imageUri }} style={styles.preview} />
          ) : (
            <Text style={styles.pickText}>Pick Image</Text>
          )}
          {isUploading && (
            <View style={styles.uploadingOverlay}>
              <ActivityIndicator size="small" color="#fff" />
              <Text style={styles.uploadingText}>Uploading...</Text>
            </View>
          )}
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={saveRoom}>
          <Text style={styles.buttonText}>Save Room</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20, 
    backgroundColor: '#737373' // neutral-500
  },
  title: { 
    fontSize: 24, 
    fontWeight: '700', 
    color: 'white', 
    marginBottom: 16,
    fontFamily: 'Montserrat-Bold',
  },
  card: { 
    backgroundColor: 'white', 
    borderRadius: 20, 
    borderWidth: 1, 
    borderColor: '#e5e5e5', 
    padding: 16 
  },
  label: { 
    color: '#666', 
    marginBottom: 6,
    fontFamily: 'Montserrat-Regular',
  },
  input: { 
    backgroundColor: 'transparent', 
    borderWidth: 1, 
    borderColor: '#e5e5e5', 
    borderRadius: 12, 
    paddingHorizontal: 12, 
    paddingVertical: 12, 
    color: 'black',
    fontFamily: 'Montserrat-Regular',
  },
  imagePicker: { 
    height: 120, 
    borderWidth: 1, 
    borderColor: '#e5e5e5', 
    borderRadius: 12, 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  preview: { 
    width: '100%', 
    height: '100%', 
    borderRadius: 12 
  },
  pickText: { 
    color: '#000', 
    fontWeight: '600',
    fontFamily: 'Montserrat-Bold',
  },
  button: { 
    marginTop: 20, 
    backgroundColor: 'black', 
    borderRadius: 14, 
    paddingVertical: 14, 
    alignItems: 'center' 
  },
  buttonText: { 
    color: 'white', 
    fontWeight: '700',
    fontFamily: 'Montserrat-Bold',
  },
  uploadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
  },
  uploadingText: {
    color: 'white',
    marginTop: 8,
    fontSize: 12,
    fontFamily: 'Montserrat-Regular',
  },
});