// src/utils/deviceLibrary.js
// Room-based device library with logical categorization

export const ROOM_TYPES = {
  HALL: 'Hall',
  KITCHEN: 'Kitchen',
  BEDROOM: 'Bedroom',
  BATHROOM: 'Bathroom',
  STUDY_ROOM: 'Study Room',
  GUEST_ROOM: 'Guest Room',
  DINING_HALL: 'Dining Hall',
  LIVING_ROOM: 'Living Room',
  GARAGE: 'Garage',
  GARDEN: 'Garden',
  OFFICE: 'Office',
  GYM: 'Gym',
  LAUNDRY: 'Laundry Room'
};

export const DEVICE_CATEGORIES = {
  LIGHTING: 'Lighting',
  CLIMATE: 'Climate Control',
  KITCHEN_APPLIANCES: 'Kitchen Appliances',
  ENTERTAINMENT: 'Entertainment',
  SECURITY: 'Security',
  CLEANING: 'Cleaning',
  SMART_CONTROLS: 'Smart Controls',
  CUSTOM: 'Custom'
};

// Default devices for each room using the 17 available assets
export const DEFAULT_ROOM_DEVICES = {
  [ROOM_TYPES.HALL]: [
    { name: 'AC', image: require('../../assets/Devices/AC.png'), type: 'AC', on: false },
    { name: 'Fan', image: require('../../assets/Devices/fan.png'), type: 'Fan', on: false },
    { name: 'Light Bulb', image: require('../../assets/Devices/light-bulb.png'), type: 'Light', on: false },
    { name: 'Sound System', image: require('../../assets/Devices/sound-system.png'), type: 'Audio', on: false },
    { name: 'Television', image: require('../../assets/Devices/television.png'), type: 'TV', on: false },
    { name: 'Bulb', image: require('../../assets/Devices/bulb.png'), type: 'Light', on: false }
  ],

  [ROOM_TYPES.KITCHEN]: [
    { name: 'Fridge', image: require('../../assets/Devices/fridge.png'), type: 'Fridge', on: false },
    { name: 'Exhaust Fan', image: require('../../assets/Devices/exhaust-pipe.png'), type: 'Fan', on: false },
    { name: 'Induction Stove', image: require('../../assets/Devices/induction-stove.png'), type: 'Stove', on: false },
    { name: 'Light', image: require('../../assets/Devices/light-bulb.png'), type: 'Light', on: false },
    { name: 'Water Filter', image: require('../../assets/Devices/water-filter.png'), type: 'Filter', on: false },
    { name: 'Oven', image: require('../../assets/Devices/oven.png'), type: 'Oven', on: false }
  ],

  [ROOM_TYPES.BEDROOM]: [
    { name: 'AC', image: require('../../assets/Devices/AC.png'), type: 'AC', on: false },
    { name: 'Ceiling Fan', image: require('../../assets/Devices/ceiling-fan.png'), type: 'Fan', on: false },
    { name: 'Table Fan', image: require('../../assets/Devices/table-fan.png'), type: 'Fan', on: false },
    { name: 'Air Cooler', image: require('../../assets/Devices/air-cooler.png'), type: 'Cooler', on: false }
  ],

  [ROOM_TYPES.BATHROOM]: [
    { name: 'Water Boiler', image: require('../../assets/Devices/water-boiler.png'), type: 'Boiler', on: false },
    { name: 'Bulb', image: require('../../assets/Devices/bulb.png'), type: 'Light', on: false },
    { name: 'Electric Motor', image: require('../../assets/Devices/electric-motor.png'), type: 'Motor', on: false }
  ],

};

// Get default devices for a specific room
export const getDefaultDevicesForRoom = (roomType) => {
  return DEFAULT_ROOM_DEVICES[roomType] || [];
};

// Get all available device types for custom devices
export const getAllDeviceTypes = () => {
  return [
    { name: 'Air Conditioner', image: require('../../assets/Devices/AC.png'), type: 'AC' },
    { name: 'Air Cooler', image: require('../../assets/Devices/air-cooler.png'), type: 'Cooler' },
    { name: 'Bulb', image: require('../../assets/Devices/bulb.png'), type: 'Light' },
    { name: 'Ceiling Fan', image: require('../../assets/Devices/ceiling-fan.png'), type: 'Fan' },
    { name: 'Electric Motor', image: require('../../assets/Devices/electric-motor.png'), type: 'Motor' },
    { name: 'Exhaust Fan', image: require('../../assets/Devices/exhaust-pipe.png'), type: 'Fan' },
    { name: 'Fan', image: require('../../assets/Devices/fan.png'), type: 'Fan' },
    { name: 'Fridge', image: require('../../assets/Devices/fridge.png'), type: 'Fridge' },
    { name: 'Induction Stove', image: require('../../assets/Devices/induction-stove.png'), type: 'Stove' },
    { name: 'Light Bulb', image: require('../../assets/Devices/light-bulb.png'), type: 'Light' },
    { name: 'Mixer', image: require('../../assets/Devices/mixer.png'), type: 'Mixer' },
    { name: 'Oven', image: require('../../assets/Devices/oven.png'), type: 'Oven' },
    { name: 'Sound System', image: require('../../assets/Devices/sound-system.png'), type: 'Audio' },
    { name: 'Table Fan', image: require('../../assets/Devices/table-fan.png'), type: 'Fan' },
    { name: 'Television', image: require('../../assets/Devices/television.png'), type: 'TV' },
    { name: 'Water Boiler', image: require('../../assets/Devices/water-boiler.png'), type: 'Boiler' },
    { name: 'Water Filter', image: require('../../assets/Devices/water-filter.png'), type: 'Filter' }
  ];
};

// Get devices by category
export const getDevicesByCategory = (category) => {
  const allDevices = getAllDevices();
  return allDevices.filter(device => device.category === category);
};

// Search devices
export const searchDevices = (query) => {
  const allDevices = getAllDevices();
  return allDevices.filter(device => 
    device.name.toLowerCase().includes(query.toLowerCase()) ||
    device.type.toLowerCase().includes(query.toLowerCase()) ||
    device.category.toLowerCase().includes(query.toLowerCase())
  );
};

// Get device categories
export const getDeviceCategories = () => {
  return Object.values(DEVICE_CATEGORIES);
};

// Get room types
export const getRoomTypes = () => {
  return Object.values(ROOM_TYPES);
};

