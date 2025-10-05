import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../theme';

// Simulate a vertical gradient without expo-linear-gradient by layering two views
export default function GradientBackground({ children, style }) {
  const { theme } = useTheme();
  const [top, bottom] = theme.gradients.background;

  return (
    <View style={[styles.container, style]}>
      <View style={[styles.topHalf, { backgroundColor: top }]} />
      <View style={[styles.bottomHalf, { backgroundColor: bottom }]} />
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topHalf: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '55%'
  },
  bottomHalf: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '55%'
  },
  content: {
    flex: 1,
  }
});
