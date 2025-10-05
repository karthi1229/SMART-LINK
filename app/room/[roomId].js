import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { getDefaultDevicesForRoom } from '../../src/utils/deviceLibrary';

const { width } = Dimensions.get('window');

export default function Room() {
  const router = useRouter();
  const { roomId, devices: devicesParam } = useLocalSearchParams();
  
  // Get default devices for the room
  const getRoomDevices = (roomName) => {
    return getDefaultDevicesForRoom(roomName);
  };
  
  const initialDevices = devicesParam ? JSON.parse(devicesParam) : getRoomDevices(roomId);
  const [devices, setDevices] = useState(initialDevices);
  const [hasChanges, setHasChanges] = useState(false);

  // Load saved devices from AsyncStorage when component mounts
  useEffect(() => {
    loadSavedDevices();
  }, []);

  // Save devices to AsyncStorage whenever devices change
  useEffect(() => {
    if (devices.length > 0) {
      saveDevicesToStorage();
    }
  }, [devices]);

  const loadSavedDevices = async () => {
    try {
      const savedDevices = await AsyncStorage.getItem(`room_${roomId}_devices`);
      if (savedDevices) {
        const parsedDevices = JSON.parse(savedDevices);
        setDevices(parsedDevices);
        setHasChanges(true);
      }
    } catch (error) {
      console.error('Error loading saved devices:', error);
    }
  };

  const saveDevicesToStorage = async () => {
    try {
      await AsyncStorage.setItem(`room_${roomId}_devices`, JSON.stringify(devices));
      console.log(`Devices saved for room: ${roomId}`);
    } catch (error) {
      console.error('Error saving devices:', error);
    }
  };

  const availableDevices = [
    { name: "Light 2", image: require('../../assets/Devices/bulb.png'), type: "Light" },
    { name: "Table Fan", image: require('../../assets/Devices/table-fan.png'), type: "Fan" },
    { name: "Fridge", image: require('../../assets/Devices/fridge.png'), type: "Fridge" },
    { name: "Oven", image: require('../../assets/Devices/oven.png'), type: "Oven" },
    { name: "Sound System", image: require('../../assets/Devices/sound-system.png'), type: "Audio" },
    { name: "Water Boiler", image: require('../../assets/Devices/water-boiler.png'), type: "Water" },
    { name: "Mixer", image: require('../../assets/Devices/mixer.png'), type: "Kitchen" },
    { name: "Induction Stove", image: require('../../assets/Devices/induction-stove.png'), type: "Kitchen" },
  ];

  const toggleDevice = index => {
    const newDevices = [...devices];
    newDevices[index].on = !newDevices[index].on;
    setDevices(newDevices);
    setHasChanges(true);
  };

  const addDevice = () => {
    // Navigate directly to the enhanced add device page
    router.push('/add-appliance');
  };


  const removeDevice = (index) => {
    Alert.alert(
      "Remove Device",
      `Are you sure you want to remove ${devices[index].name}?`,
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Remove", 
          style: "destructive",
          onPress: () => {
            setDevices(devices.filter((_, i) => i !== index));
            setHasChanges(true);
          }
        }
      ]
    );
  };

  // Handle back navigation with save confirmation
  const handleBackPress = () => {
    if (hasChanges) {
      Alert.alert(
        "Save Changes",
        "You have unsaved changes. Do you want to save them before leaving?",
        [
          { text: "Don't Save", style: "cancel", onPress: () => router.back() },
          { 
            text: "Save", 
            onPress: async () => {
              await saveDevicesToStorage();
              router.back();
            }
          }
        ]
      );
    } else {
      router.back();
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBackPress} style={styles.backButton}>
          <Image source={require('../../assets/images/back-arrow.png')} style={styles.backIcon} tintColor="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {roomId}
        </Text>
        <View style={styles.headerSpacer} />
      </View>

      {/* Devices Section */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.devicesGrid}>
          {devices.map((device, idx) => (
            <View key={idx} style={styles.deviceCard}>
              <View style={styles.deviceHeader}>
                <View style={styles.deviceInfo}>
                  <Image source={device.image} style={styles.deviceImage} />
                  <Text style={styles.deviceName}>
                    {device.name}
                  </Text>
                  <Text style={styles.deviceStatus}>
                    {device.on ? 'On' : 'Off'}
                  </Text>
                </View>
                
                <View style={styles.deviceControls}>
                  {/* Delete Button */}
                  <TouchableOpacity 
                    onPress={() => removeDevice(idx)}
                    style={styles.deleteButton}
                  >
                    <Image source={require('../../assets/images/delete.png')} style={styles.deleteIcon} />
                  </TouchableOpacity>
                  
                  {/* Toggle Switch */}
                  <TouchableOpacity 
                    onPress={() => toggleDevice(idx)}
                    style={[
                      styles.toggleSwitch,
                      device.on ? styles.toggleSwitchOn : styles.toggleSwitchOff
                    ]}
                  >
                    <View style={[
                      styles.toggleThumb,
                      device.on ? styles.toggleThumbOn : styles.toggleThumbOff
                    ]} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Bottom + Button to add more devices */}
      <TouchableOpacity 
        style={styles.floatingButton}
        onPress={addDevice}
      >
        <Image source={require('../../assets/images/plus.png')} style={styles.floatingButtonIcon} tintColor="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#737373', // neutral-500
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 48,
    paddingBottom: 20,
    backgroundColor: 'black',
  },
  backButton: {
    padding: 8,
  },
  backIcon: {
    width: 24,
    height: 24,
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: 'Montserrat-Bold',
    color: 'white',
    textAlign: 'center',
  },
  headerSpacer: {
    width: 40,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  devicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  deviceCard: {
    width: '48%',
    marginBottom: 20,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  deviceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  deviceInfo: {
    flex: 1,
    alignItems: 'center',
  },
  deviceControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  deleteButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#ffebee',
  },
  deleteIcon: {
    width: 20,
    height: 20,
    tintColor: '#f44336',
  },
  deviceImage: {
    width: 48,
    height: 48,
    marginBottom: 12,
  },
  deviceName: {
    fontSize: 16,
    fontFamily: 'Montserrat-Bold',
    color: 'black',
    textAlign: 'center',
    marginBottom: 4,
  },
  deviceStatus: {
    fontSize: 14,
    fontFamily: 'Montserrat-Regular',
    color: '#666',
    textAlign: 'center',
  },
  toggleSwitch: {
    width: 60,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  toggleSwitchOn: {
    backgroundColor: 'black',
  },
  toggleSwitchOff: {
    backgroundColor: '#d1d5db',
  },
  toggleThumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'white',
  },
  toggleThumbOn: {
    marginLeft: 8,
  },
  toggleThumbOff: {
    marginRight: 8,
  },
  floatingButton: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  floatingButtonIcon: {
    width: 24,
    height: 24,
  },
});