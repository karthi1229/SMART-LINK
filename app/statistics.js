// app/statistics.js
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function Statistics() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Energy Usage</Text>
      <View style={styles.card}>
        <Text style={styles.section}>This Week</Text>
        <View style={styles.graphPlaceholder} />
      </View>

      <View style={styles.row}>
        <View style={styles.smallCard}>
          <Text style={styles.metricLabel}>Total kWh</Text>
          <Text style={styles.metricValue}>12.8</Text>
        </View>
        <View style={styles.smallCard}>
          <Text style={styles.metricLabel}>Cost</Text>
          <Text style={styles.metricValue}>$3.40</Text>
        </View>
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
    padding: 16,
    marginBottom: 16,
  },
  section: { 
    fontSize: 14, 
    color: '#666', 
    marginBottom: 12,
    fontFamily: 'Montserrat-Regular',
  },
  graphPlaceholder: {
    height: 180,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    backgroundColor: '#f8f8f8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  row: { 
    flexDirection: 'row', 
    justifyContent: 'space-between' 
  },
  smallCard: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    padding: 16,
  },
  metricLabel: { 
    color: '#666', 
    marginBottom: 6,
    fontFamily: 'Montserrat-Regular',
  },
  metricValue: { 
    color: 'black', 
    fontSize: 20, 
    fontWeight: '700',
    fontFamily: 'Montserrat-Bold',
  },
});