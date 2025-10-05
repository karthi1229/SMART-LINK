// app/add-appliance.js
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function AddAppliance() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Device</Text>
      <Text style={styles.message}>Device management will be implemented step by step.</Text>
      
      <TouchableOpacity style={styles.button} onPress={() => router.back()}>
        <Text style={styles.buttonText}>Go Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#737373',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },
  title: { 
    fontSize: 24, 
    fontFamily: 'Montserrat-Bold',
    color: 'white', 
    marginBottom: 16,
    textAlign: 'center'
  },
  message: {
    fontSize: 16,
    fontFamily: 'Montserrat-Regular',
    color: 'white',
    textAlign: 'center',
    marginBottom: 32
  },
  button: { 
    backgroundColor: 'black', 
    borderRadius: 14, 
    paddingVertical: 14, 
    paddingHorizontal: 32,
    alignItems: 'center' 
  },
  buttonText: { 
    color: 'white', 
    fontFamily: 'Montserrat-Bold',
    fontSize: 16
  },
});