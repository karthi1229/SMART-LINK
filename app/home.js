// app/home.js
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';
import { useFocusEffect, useRouter } from 'expo-router';
import { doc, getDoc } from 'firebase/firestore';
import React, { useCallback, useEffect, useState } from 'react';
import { Alert, Animated, Dimensions, Image, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { auth, db } from '../src/config/firebase';
import { WEATHER_CONFIG } from '../src/config/weather';
import { useTheme } from '../src/context/ThemeContext';
import { getDefaultDevicesForRoom, ROOM_TYPES } from '../src/utils/deviceLibrary';

const { width } = Dimensions.get('window');

export default function Home() {
  const router = useRouter();
  const { theme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [username, setUsername] = useState("User");
  const [weather, setWeather] = useState({ 
    temp: 0, 
    description: 'Loading...', 
    city: 'Getting location...', 
    details: { 
      sensible: 0, 
      precipitation: 0, 
      humidity: 0, 
      wind: 0 
    } 
  });
  const [weatherLoading, setWeatherLoading] = useState(true);
  // Default rooms with appropriate devices based on common sense
  const defaultRooms = [
    {
      name: "Hall",
      icon: "🏠",
      image: require('../assets/Rooms/hall.jpg'),
      devices: getDefaultDevicesForRoom(ROOM_TYPES.HALL),
      id: 'hall'
    },
    {
      name: "Kitchen", 
      icon: "🍳",
      image: require('../assets/Rooms/kitchen.jpg'),
      devices: getDefaultDevicesForRoom(ROOM_TYPES.KITCHEN),
      id: 'kitchen'
    },
    {
      name: "Bathroom",
      icon: "🚿", 
      image: require('../assets/Rooms/bathroom.png'),
      devices: getDefaultDevicesForRoom(ROOM_TYPES.BATHROOM),
      id: 'bathroom'
    },
    {
      name: "Bedroom",
      icon: "🛏️",
      image: require('../assets/Rooms/bedroom.jpg'), 
      devices: getDefaultDevicesForRoom(ROOM_TYPES.BEDROOM),
      id: 'bedroom'
    },
  ];

  const [rooms, setRooms] = useState(defaultRooms);
  const [selectedRoom, setSelectedRoom] = useState('hall'); // Default to hall
  
  // Toggle device function
  const toggleDevice = async (deviceIndex) => {
    const currentRoom = rooms.find(r => r.id === selectedRoom);
    if (!currentRoom) return;

    setRooms(prevRooms => {
      return prevRooms.map(room => {
        if (room.id === selectedRoom) {
          const updatedDevices = room.devices.map((device, index) => {
            if (index === deviceIndex) {
              return { ...device, on: !device.on };
            }
            return device;
          });
          return { ...room, devices: updatedDevices };
        }
        return room;
      });
    });

    // Save devices to AsyncStorage for user-added rooms
    if (currentRoom.id && currentRoom.id.startsWith('user-')) {
      try {
        const updatedRoom = rooms.find(r => r.id === selectedRoom);
        if (updatedRoom) {
          await AsyncStorage.setItem(`room_${currentRoom.id}_devices`, JSON.stringify(updatedRoom.devices));
        }
      } catch (error) {
        console.error('Error saving device state:', error);
      }
    }
  };

  const availableDevices = [
    { name: "Light", image: require('../assets/Devices/light-bulb.png'), type: "Light" },
    { name: "Bulb", image: require('../assets/Devices/bulb.png'), type: "Light" },
    { name: "Ceiling Fan", image: require('../assets/Devices/ceiling-fan.png'), type: "Fan" },
    { name: "Table Fan", image: require('../assets/Devices/table-fan.png'), type: "Fan" },
    { name: "AC", image: require('../assets/Devices/AC.png'), type: "AC" },
    { name: "TV", image: require('../assets/Devices/television.png'), type: "TV" },
    { name: "Fridge", image: require('../assets/Devices/fridge.png'), type: "Fridge" },
    { name: "Oven", image: require('../assets/Devices/oven.png'), type: "Oven" },
    { name: "Sound System", image: require('../assets/Devices/sound-system.png'), type: "Audio" },
    { name: "Water Boiler", image: require('../assets/Devices/water-boiler.png'), type: "Water" },
    { name: "Mixer", image: require('../assets/Devices/mixer.png'), type: "Kitchen" },
    { name: "Induction Stove", image: require('../assets/Devices/induction-stove.png'), type: "Kitchen" },
    { name: "Exhaust Fan", image: require('../assets/Devices/exhaust-pipe.png'), type: "Fan" },
    { name: "Electric Motor", image: require('../assets/Devices/electric-motor.png'), type: "Motor" },
    { name: "Air Cooler", image: require('../assets/Devices/air-cooler.png'), type: "Cooler" },
    { name: "Water Filter", image: require('../assets/Devices/water-filter.png'), type: "Filter" }
  ];

  const roomImages = [
    require('../assets/Rooms/hall.jpg'),
    require('../assets/Rooms/kitchen.jpg'),
    require('../assets/Rooms/bathroom.png'),
    require('../assets/Rooms/bedroom.jpg'),
    require('../assets/Rooms/dinninghall.png')
  ];

  // Weather API function
  const fetchWeatherData = async (latitude, longitude) => {
    try {
      // Check if API key is configured
      if (WEATHER_CONFIG.API_KEY === 'YOUR_OPENWEATHERMAP_API_KEY') {
        setWeather(WEATHER_CONFIG.FALLBACK_DATA);
        setWeatherLoading(false);
        return;
      }

      const apiUrl = `${WEATHER_CONFIG.BASE_URL}/weather?lat=${latitude}&lon=${longitude}&appid=${WEATHER_CONFIG.API_KEY}&units=metric`;

      // Using OpenWeatherMap API (free tier)
      const response = await fetch(apiUrl);
      
      if (!response.ok) {
        throw new Error(`Weather API request failed: ${response.status}`);
      }
      
      const data = await response.json();
      
      setWeather({
        temp: Math.round(data.main.temp),
        description: data.weather[0].description.charAt(0).toUpperCase() + data.weather[0].description.slice(1),
        city: `${data.name}, ${data.sys.country}`,
        details: {
          sensible: Math.round(data.main.feels_like),
          precipitation: data.rain ? Math.round(data.rain['1h'] || 0) : 0,
          humidity: data.main.humidity,
          wind: Math.round(data.wind.speed * 3.6) // Convert m/s to km/h
        }
      });
    } catch (error) {
      console.error('Error fetching weather data:', error);
      // Fallback to default data if API fails
      setWeather(WEATHER_CONFIG.FALLBACK_DATA);
    } finally {
      setWeatherLoading(false);
    }
  };

  // Get user location and fetch weather
  const getLocationAndWeather = async () => {
    try {
      // Request location permission
      const { status } = await Location.requestForegroundPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Location permission is required for weather data');
        setWeather({
          temp: 22,
          description: 'Permission denied',
          city: 'Location access required',
          details: {
            sensible: 27,
            precipitation: 0,
            humidity: 66,
            wind: 16
          }
        });
        setWeatherLoading(false);
        return;
      }

      // Get current location
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
        timeout: 10000,
        maximumAge: 300000 // 5 minutes
      });
      
      const { latitude, longitude } = location.coords;
      
      // Fetch weather data
      await fetchWeatherData(latitude, longitude);
    } catch (error) {
      console.error('Error getting location:', error);
      setWeather({
        temp: 22,
        description: 'Location error',
        city: 'Unable to get location',
        details: {
          sensible: 27,
          precipitation: 0,
          humidity: 66,
          wind: 16
        }
      });
      setWeatherLoading(false);
    }
  };

  useEffect(() => {
    // Clear room caches to ensure fresh data
    const clearRoomCaches = async () => {
      try {
        await AsyncStorage.removeItem('room_Kitchen_devices');
        await AsyncStorage.removeItem('room_Bathroom_devices');
        await AsyncStorage.removeItem('room_Bedroom_devices');
      } catch (error) {
        console.error('Error clearing room caches:', error);
      }
    };

    // Get current user and fetch user data
    const getCurrentUser = async () => {
      const currentUser = auth.currentUser;
      if (currentUser) {
        try {
          const docRef = doc(db, 'users', currentUser.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setUsername(docSnap.data().name || "User");
          }
        } catch (error) {
          console.error('Error fetching user data:', error.message);
        }
      }
    };

    clearRoomCaches();
    getCurrentUser();
    // Fetch weather data when component mounts
    getLocationAndWeather();
    // Load saved room devices
    loadSavedRoomDevices();
  }, []);

  // Load saved devices for each room and user-added rooms
  const loadSavedRoomDevices = async () => {
    try {
      // Load user-added rooms
      const existingUserRooms = await AsyncStorage.getItem('user_rooms');
      const userRooms = existingUserRooms ? JSON.parse(existingUserRooms) : [];
      
      // Combine default rooms with user-added rooms
      const allRooms = [...defaultRooms, ...userRooms];
      
      const updatedRooms = await Promise.all(
        allRooms.map(async (room) => {
          try {
            // Always use default devices for Hall, Kitchen, Bathroom, and Bedroom to ensure correct devices show
            if (room.id === 'hall' || room.id === 'kitchen' || room.id === 'bathroom' || room.id === 'bedroom') {
              return room;
            }
            // For user-added rooms, load saved devices if any
            if (room.id && room.id.startsWith('user-')) {
              const savedDevices = await AsyncStorage.getItem(`room_${room.id}_devices`);
              if (savedDevices) {
                const parsedDevices = JSON.parse(savedDevices);
                return { ...room, devices: parsedDevices };
              }
            }
            // For other rooms, try loading by name (legacy support)
            const savedDevices = await AsyncStorage.getItem(`room_${room.name}_devices`);
            if (savedDevices) {
              const parsedDevices = JSON.parse(savedDevices);
              return { ...room, devices: parsedDevices };
            }
          } catch (error) {
            console.error(`Error loading devices for room ${room.name}:`, error);
          }
          return room;
        })
      );
      setRooms(updatedRooms);
    } catch (error) {
      console.error('Error loading saved room devices:', error);
    }
  };

  // Reload devices when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      loadSavedRoomDevices();
    }, [])
  );

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: async () => {
            try {
              console.log('=== LOGOUT PROCESS STARTED ===');
              console.log('Platform:', Platform.OS);
              console.log('Current user before logout:', auth.currentUser?.uid);

              // Clear local state first
              setUsername("User");
              setSidebarOpen(false);

              // Sign out from Firebase
              await auth.signOut();
              console.log('auth.signOut() completed successfully');
              console.log('Current user after logout:', auth.currentUser);

              // Add a small delay for web platform to ensure auth state is properly updated
              if (Platform.OS === 'web') {
                await new Promise(resolve => setTimeout(resolve, 200));
              }

              // Navigate to login screen
              router.replace('/');
              console.log('Navigation to login page completed');

              console.log('=== LOGOUT PROCESS COMPLETED ===');

            } catch (error) {
              console.error('=== LOGOUT ERROR ===', error);
              Alert.alert('Error', `Failed to logout: ${error.message}`);
            }
          }
        }
      ]
    );
  };

  // Add new room function
  const addRoom = () => {
    // Navigate to the dedicated add-room screen
    router.push('/add-room');
  };

  // Create new room
  const createNewRoom = (roomName) => {
    const newRoom = {
      name: roomName,
      icon: "🏠", // Default icon
      devices: [],
      image: require('../assets/Rooms/bedroom.jpg'), // Default image
      isDefault: false,
      id: `user-${Date.now()}` // Unique ID for user-added rooms
    };

    setRooms(prevRooms => [...prevRooms, newRoom]);
    Alert.alert('Success', `Room "${roomName}" added successfully!`);
  };

  // Delete room function
  const deleteRoom = async (roomId, roomName, isDefault) => {
    if (isDefault) {
      Alert.alert(
        'Cannot Delete',
        'Default rooms cannot be deleted. You can only delete rooms that you have added.',
        [{ text: 'OK' }]
      );
      return;
    }

    Alert.alert(
      'Delete Room',
      `Are you sure you want to delete "${roomName}"? This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: async () => {
            try {
              // Remove from state
              setRooms(prevRooms => prevRooms.filter(room => room.id !== roomId));
              
              // Remove from AsyncStorage
              const existingUserRooms = await AsyncStorage.getItem('user_rooms');
              if (existingUserRooms) {
                const userRooms = JSON.parse(existingUserRooms);
                const updatedUserRooms = userRooms.filter(room => room.id !== roomId);
                await AsyncStorage.setItem('user_rooms', JSON.stringify(updatedUserRooms));
              }
              
              // Remove saved devices for this room
              await AsyncStorage.removeItem(`room_${roomId}_devices`);
              
              // If deleted room was selected, switch to hall
              if (selectedRoom === roomId) {
                setSelectedRoom('hall');
              }
              Alert.alert('Success', `Room "${roomName}" deleted successfully!`);
            } catch (error) {
              console.error('Error deleting room:', error);
              Alert.alert('Error', 'Failed to delete room. Please try again.');
            }
          }
        }
      ]
    );
  };

  // Delete device function
  const deleteDevice = (deviceIndex) => {
    const currentRoom = rooms.find(r => r.id === selectedRoom);
    const deviceName = currentRoom?.devices[deviceIndex]?.name;

    Alert.alert(
      'Delete Device',
      `Are you sure you want to remove "${deviceName}" from ${currentRoom?.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: async () => {
            try {
              setRooms(prevRooms => {
                return prevRooms.map(room => {
                  if (room.id === selectedRoom) {
                    const updatedDevices = room.devices.filter((_, index) => index !== deviceIndex);
                    return { ...room, devices: updatedDevices };
                  }
                  return room;
                });
              });

              // Save devices to AsyncStorage for user-added rooms
              if (currentRoom.id && currentRoom.id.startsWith('user-')) {
                const updatedRoom = rooms.find(r => r.id === selectedRoom);
                if (updatedRoom) {
                  const updatedDevices = updatedRoom.devices.filter((_, index) => index !== deviceIndex);
                  await AsyncStorage.setItem(`room_${currentRoom.id}_devices`, JSON.stringify(updatedDevices));
                }
              }

              Alert.alert('Success', `"${deviceName}" removed successfully!`);
            } catch (error) {
              console.error('Error deleting device:', error);
              Alert.alert('Error', 'Failed to delete device. Please try again.');
            }
          }
        }
      ]
    );
  };

  // Show add device modal
  const showAddDeviceModal = () => {
    const currentRoom = rooms.find(r => r.id === selectedRoom);
    
    Alert.alert(
      'Add Device',
      `Choose a device to add to ${currentRoom?.name}:`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Choose Device', 
          onPress: () => showDeviceSelection()
        }
      ]
    );
  };

  // Show device selection
  const showDeviceSelection = () => {
    // Create a simple selection using multiple alerts
    const deviceOptions = availableDevices.slice(0, 8); // Show first 8 devices for simplicity
    
    const deviceButtons = deviceOptions.map((device, index) => ({
      text: device.name,
      onPress: () => addDeviceToRoom(device)
    }));

    deviceButtons.push({ text: 'Cancel', style: 'cancel' });

    Alert.alert(
      'Select Device',
      'Choose a device to add:',
      deviceButtons
    );
  };

  // Add device to room
  const addDeviceToRoom = async (device) => {
    const newDevice = {
      name: device.name,
      image: device.image,
      type: device.type,
      on: false
    };

    const currentRoom = rooms.find(r => r.id === selectedRoom);
    if (!currentRoom) return;

    setRooms(prevRooms => {
      return prevRooms.map(room => {
        if (room.id === selectedRoom) {
          return { ...room, devices: [...room.devices, newDevice] };
        }
        return room;
      });
    });

    // Save devices to AsyncStorage for user-added rooms
    if (currentRoom.id && currentRoom.id.startsWith('user-')) {
      try {
        const updatedRoom = rooms.find(r => r.id === selectedRoom);
        if (updatedRoom) {
          await AsyncStorage.setItem(`room_${currentRoom.id}_devices`, JSON.stringify([...updatedRoom.devices, newDevice]));
        }
      } catch (error) {
        console.error('Error saving device:', error);
      }
    }

    Alert.alert('Success', `"${device.name}" added to ${currentRoom?.name}!`);
  };

  return (
         <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
           {/* Sidebar Overlay */}
           {sidebarOpen && (
             <TouchableOpacity
               style={styles.sidebarOverlay}
               onPress={() => setSidebarOpen(false)}
               activeOpacity={1}
             />
           )}

      {/* Sidebar */}
      <View style={[styles.sidebar, { 
        left: sidebarOpen ? 0 : -256, 
        backgroundColor: theme.colors.surface 
      }]}>
        {/* Profile */}
        <View style={styles.profileSection}>
          <Image source={require('../assets/images/user.png')} style={styles.profileImage} />
          <Text style={[styles.profileText, { color: theme.colors.text }]}>{username}</Text>
        </View>

        {/* Menu */}
        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => {
            setSidebarOpen(false);
            router.push('/profile');
          }}
        >
          <Image source={require('../assets/images/user.png')} style={styles.menuIcon} tintColor={theme.colors.text} />
          <Text style={[styles.menuText, { color: theme.colors.text }]}>Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => {
            setSidebarOpen(false);
            router.push('/settings');
          }}
        >
          <Image source={require('../assets/images/setting.png')} style={styles.menuIcon} tintColor={theme.colors.text} />
          <Text style={[styles.menuText, { color: theme.colors.text }]}>Settings</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={handleLogout}>
          <Image source={require('../assets/images/logout.png')} style={styles.menuIcon} tintColor={theme.colors.text} />
          <Text style={[styles.menuText, { color: theme.colors.text }]}>Logout</Text>
        </TouchableOpacity>

      </View>

      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.colors.surface }]}>
        <TouchableOpacity onPress={() => setSidebarOpen(true)}>
          <Image source={require('../assets/images/side.png')} style={styles.headerIcon} tintColor={theme.colors.text} />
        </TouchableOpacity>

        <Text style={[styles.headerTitle, { color: theme.colors.text }]}>SMART HOME APP</Text>

        <TouchableOpacity onPress={() => alert('Notification clicked!')}>
          <Image source={require('../assets/images/bell.png')} style={styles.headerIcon} tintColor={theme.colors.text} />
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Welcome Section */}
        <View style={styles.welcomeSection}>
          <Text style={[styles.welcomeTitle, { color: theme.colors.text }]}>
            Hello {username} 👋
          </Text>
          <Text style={[styles.welcomeSubtitle, { color: theme.colors.textSecondary }]}>
            Welcome to Home
          </Text>
        </View>

        {/* Weather Widget */}
        <View style={[styles.weatherWidget, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.weatherHeader}>
            <Text style={[styles.weatherDescription, { color: theme.colors.text }]}>
              {weather.description}
            </Text>
            <View style={styles.weatherRightHeader}>
              <Text style={[styles.weatherTemp, { color: theme.colors.text }]}>
                {weather.temp}°
              </Text>
              <TouchableOpacity 
                style={styles.refreshButton}
                onPress={() => {
                  setWeatherLoading(true);
                  getLocationAndWeather();
                }}
                disabled={weatherLoading}
              >
                <Text style={styles.refreshButtonText}>
                  {weatherLoading ? '⟳' : '↻'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          <Text style={[styles.weatherCity, { color: theme.colors.textSecondary }]}>
            {weather.city}
          </Text>
          <View style={styles.weatherDetails}>
            <Text style={[styles.weatherDetailItem, { color: theme.colors.textSecondary }]}>
              {weather.details.sensible}°C Sensible
            </Text>
            <Text style={[styles.weatherDetailItem, { color: theme.colors.textSecondary }]}>
              {weather.details.precipitation}% Precipitation
            </Text>
            <Text style={[styles.weatherDetailItem, { color: theme.colors.textSecondary }]}>
              {weather.details.humidity}% Humidity
            </Text>
            <Text style={[styles.weatherDetailItem, { color: theme.colors.textSecondary }]}>
              {weather.details.wind} km/h Wind
            </Text>
          </View>
        </View>

        {/* Rooms Section */}
        <View style={styles.roomsHeader}>
          <Text style={[styles.roomsTitle, { color: theme.colors.text }]}>
            Your Rooms
          </Text>
        </View>

        {/* Horizontal Scrolling Rooms */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.roomsScrollView}
          contentContainerStyle={styles.roomsContainer}
        >
          {rooms.map((room, roomIndex) => (
            <TouchableOpacity
              key={room.id || roomIndex}
              style={[styles.roomItem, selectedRoom === room.id && styles.roomItemActive]}
              onPress={() => setSelectedRoom(room.id)}
            >
              <View style={styles.roomIconContainer}>
                <Text style={styles.roomIcon}>{room.icon}</Text>
              </View>
              <Text style={styles.roomLabel}>{room.name}</Text>
              {/* Delete button for user-added rooms */}
              {!room.isDefault && room.id && room.id.startsWith('user-') && (
                <TouchableOpacity
                  style={styles.deleteRoomButtonSmall}
                  onPress={() => deleteRoom(room.id, room.name, room.isDefault)}
                >
                  <Image source={require('../assets/images/delete.png')} style={styles.deleteIconSmall} />
                </TouchableOpacity>
              )}
            </TouchableOpacity>
          ))}
          
          {/* Add Room Button */}
          <TouchableOpacity
            style={styles.addRoomButton}
            onPress={addRoom}
          >
            <View style={styles.addRoomIconContainer}>
              <Image source={require('../assets/images/plus.png')} style={styles.addRoomIcon} />
            </View>
            <Text style={styles.addRoomLabel}>Add Room</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Devices for Selected Room */}
        {selectedRoom && (
          <View style={styles.devicesSection}>
            <Text style={styles.sectionTitle}>
              {rooms.find(r => r.id === selectedRoom)?.name} Devices
            </Text>
            <View style={styles.devicesGrid}>
              {rooms.find(r => r.id === selectedRoom)?.devices.map((device, deviceIndex) => (
                <View key={deviceIndex} style={styles.deviceCard}>
                  {/* Delete button for devices */}
                  <TouchableOpacity
                    style={styles.deleteDeviceButton}
                    onPress={() => deleteDevice(deviceIndex)}
                  >
                    <Image source={require('../assets/images/delete.png')} style={styles.deleteDeviceIcon} />
                  </TouchableOpacity>
                  
                  <View style={styles.deviceIconContainer}>
                    <Image source={device.image} style={styles.deviceIcon} />
                  </View>
                  <Text style={styles.deviceName}>{device.name}</Text>
                  <View style={styles.deviceToggle}>
                    <Text style={[styles.deviceStatus, { color: device.on ? '#4ade80' : '#ef4444' }]}>
                      {device.on ? 'On' : 'Off'}
                    </Text>
                    <TouchableOpacity 
                      style={[styles.toggleButton, { backgroundColor: device.on ? '#4ade80' : '#6b7280' }]}
                      onPress={() => toggleDevice(deviceIndex)}
                      activeOpacity={0.8}
                    >
                      <Animated.View style={[styles.toggleThumb, { transform: [{ translateX: device.on ? 22 : 2 }] }]} />
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
              
              {/* Add Device Button */}
              <TouchableOpacity
                style={styles.addDeviceCard}
                onPress={() => showAddDeviceModal()}
              >
                <View style={styles.addDeviceIconContainer}>
                  <Image source={require('../assets/images/plus.png')} style={styles.addDeviceIcon} />
                </View>
                <Text style={styles.addDeviceText}>Add Device</Text>
              </TouchableOpacity>
            </View>
            {/* Bottom spacing */}
            <View style={styles.bottomSpacing} />
          </View>
        )}
      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#737373', // neutral-500
  },
  sidebarOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 10,
  },
  sidebar: {
    position: 'absolute',
    top: 0,
    left: -256,
    width: 256,
    height: '100%',
    backgroundColor: 'white',
    zIndex: 20,
    paddingTop: 64,
    paddingHorizontal: 20,
    borderRightWidth: 1,
    borderRightColor: '#e5e5e5',
  },
  profileSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 12,
  },
  profileText: {
    color: 'black',
    fontFamily: 'Montserrat-Bold',
    fontSize: 18,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
  },
  menuIcon: {
    width: 24,
    height: 24,
    marginRight: 16,
  },
  menuText: {
    color: 'black',
    fontFamily: 'Montserrat-Regular',
    fontSize: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 48,
    paddingBottom: 20,
    backgroundColor: 'white',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerIcon: {
    width: 24,
    height: 24,
  },
  headerTitle: {
    color: 'black',
    fontFamily: 'Montserrat-Bold',
    fontSize: 20,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 32,
  },
  scrollContent: {
    paddingBottom: 150,
  },
  welcomeSection: {
    marginBottom: 20,
  },
  welcomeTitle: {
    fontSize: 30,
    fontFamily: 'Montserrat-Bold',
    color: 'white',
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 18,
    fontFamily: 'Montserrat-Regular',
    color: 'white',
    opacity: 0.9,
  },
  weatherWidget: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 32,
  },
  weatherHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  weatherDescription: {
    fontSize: 18,
    fontFamily: 'Montserrat-Bold',
    color: 'black',
    flex: 1,
  },
  weatherRightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  weatherTemp: {
    fontSize: 30,
    fontFamily: 'Montserrat-Bold',
    color: 'black',
    marginRight: 12,
  },
  refreshButton: {
    padding: 8,
    borderRadius: 16,
    backgroundColor: '#f0f0f0',
    minWidth: 32,
    alignItems: 'center',
  },
  refreshButtonText: {
    fontSize: 16,
    color: '#666',
  },
  weatherCity: {
    fontSize: 16,
    fontFamily: 'Montserrat-Regular',
    color: '#666',
    marginBottom: 16,
  },
  weatherDetails: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  weatherDetailItem: {
    fontSize: 14,
    fontFamily: 'Montserrat-Regular',
    color: '#666',
    width: '50%',
    marginBottom: 4,
  },
  roomsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  roomsTitle: {
    fontSize: 24,
    fontFamily: 'Montserrat-Bold',
    color: 'white',
  },
  roomsScrollView: {
    marginTop: 16,
  },
  roomsContainer: {
    paddingHorizontal: 20,
    gap: 16,
  },
  roomItem: {
    alignItems: 'center',
    width: 80,
  },
  roomItemActive: {
    opacity: 1,
  },
  roomIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 16,
    backgroundColor: '#4A90E2',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  roomIcon: {
    fontSize: 24,
  },
  roomLabel: {
    fontSize: 12,
    fontFamily: 'Montserrat-Regular',
    color: 'white',
    textAlign: 'center',
  },
  devicesSection: {
    paddingHorizontal: 20,
    marginTop: 24,
    flex: 1,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Montserrat-Bold',
    color: 'white',
    marginBottom: 20,
  },
  devicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 16,
  },
  deviceCard: {
    width: '47%',
    backgroundColor: '#2d2d2d',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  bottomSpacing: {
    height: 120,
  },
  deviceIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  deviceIcon: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },
  deviceName: {
    fontSize: 16,
    fontFamily: 'Montserrat-Bold',
    color: 'white',
    marginBottom: 16,
    textAlign: 'center',
  },
  deviceToggle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  deviceStatus: {
    fontSize: 14,
    fontFamily: 'Montserrat-Bold',
    fontWeight: 'bold',
  },
  toggleButton: {
    width: 50,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    paddingHorizontal: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  toggleThumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  },
  // Remove unused toggle styles
  toggleSwitch: {
    width: 50,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#555',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  toggleSwitchOn: {
    backgroundColor: '#4A90E2',
  },
  toggleThumbOn: {
    alignSelf: 'flex-end',
  },
  toggleImage: {
    width: 40,
    height: 24,
  },
  roomCard: {
    width: '48%',
    marginBottom: 20,
    backgroundColor: 'white',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  roomImageContainer: {
    height: 144,
  },
  roomImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  roomOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 16,
  },
  roomName: {
    fontSize: 18,
    fontFamily: 'Montserrat-Bold',
    color: 'white',
    marginBottom: 4,
  },
  roomDeviceCount: {
    fontSize: 14,
    fontFamily: 'Montserrat-Regular',
    color: '#e5e5e5',
  },
  defaultRoomLabel: {
    fontSize: 12,
    fontFamily: 'Montserrat-Regular',
    color: '#4ade80',
    backgroundColor: 'rgba(74, 222, 128, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    marginTop: 4,
    alignSelf: 'flex-start',
  },
  deleteRoomButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(239, 68, 68, 0.9)',
    borderRadius: 16,
    padding: 8,
    zIndex: 10,
  },
  deleteIcon: {
    width: 16,
    height: 16,
    tintColor: 'white',
  },
  // Add Room Button Styles
  addRoomButton: {
    alignItems: 'center',
    width: 80,
    marginLeft: 16,
  },
  addRoomIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 16,
    backgroundColor: '#4A90E2',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    borderWidth: 2,
    borderColor: '#ffffff',
    borderStyle: 'dashed',
  },
  addRoomIcon: {
    width: 24,
    height: 24,
    tintColor: 'white',
  },
  addRoomLabel: {
    fontSize: 12,
    fontFamily: 'Montserrat-Regular',
    color: 'white',
    textAlign: 'center',
  },
  // Delete Room Button (Small)
  deleteRoomButtonSmall: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: 'rgba(239, 68, 68, 0.9)',
    borderRadius: 12,
    padding: 4,
    zIndex: 10,
  },
  deleteIconSmall: {
    width: 12,
    height: 12,
    tintColor: 'white',
  },
  // Add Device Card Styles
  addDeviceCard: {
    width: '47%',
    backgroundColor: '#2d2d2d',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#4A90E2',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 120,
  },
  addDeviceIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  addDeviceIcon: {
    width: 32,
    height: 32,
    tintColor: '#4A90E2',
  },
  addDeviceText: {
    fontSize: 14,
    fontFamily: 'Montserrat-Bold',
    color: '#4A90E2',
    textAlign: 'center',
  },
  // Delete Device Button
  deleteDeviceButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(239, 68, 68, 0.9)',
    borderRadius: 12,
    padding: 6,
    zIndex: 10,
  },
  deleteDeviceIcon: {
    width: 14,
    height: 14,
    tintColor: 'white',
  },
});