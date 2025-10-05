import { useFonts } from "expo-font";
import { Stack, useRouter, useSegments } from "expo-router";
import { onAuthStateChanged } from 'firebase/auth';
import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { SafeAreaProvider } from "react-native-safe-area-context";
import { auth } from '../src/config/firebase';
import { ThemeProvider } from "../src/context/ThemeContext";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    "Montserrat-Regular": require("../assets/fonts/Montserrat-Regular.ttf"),
    "Montserrat-Bold": require("../assets/fonts/Montserrat-Bold.ttf"),
  });

  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const segments = useSegments();

  // Simplified font loading - just wait for fonts to load
  // Removed complex font patching that might cause issues

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      console.log('Layout: Auth state changed:', user ? `User logged in (${user.uid})` : 'User logged out');
      setUser(user);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (isLoading) return;

    const isAuthPage = segments[0] === 'login' || segments[0] === 'register' || segments[0] === 'forgot-password';
    const isProtectedPage = segments[0] === 'home' || segments[0] === 'profile' || segments[0] === 'settings' || segments[0] === 'statistics' || segments[0] === 'add-room' || segments[0] === 'add-appliance' || segments[0] === 'room';

    console.log('Layout routing check:', { 
      user: !!user, 
      segments: segments[0], 
      isAuthPage, 
      isProtectedPage
    });

    if (user && isAuthPage) {
      // User is signed in but on auth page, redirect to home
      console.log('User authenticated, redirecting to home');
      router.replace('/home');
    } else if (!user && isProtectedPage) {
      // User is not signed in but on protected page, redirect to index
      console.log('User not authenticated, redirecting to index');
      router.replace('/');
    }
  }, [user, segments, isLoading]);

  if (isLoading) {
    return (
      <SafeAreaProvider>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#737373' }}>
          <Text style={{ color: 'white', fontSize: 18 }}>Loading...</Text>
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <ThemeProvider>
      <SafeAreaProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="login" />
          <Stack.Screen name="register" />
          <Stack.Screen name="forgot-password" />
          <Stack.Screen name="home" />
          <Stack.Screen name="profile" />
          <Stack.Screen name="settings" />
          <Stack.Screen name="statistics" />
          <Stack.Screen name="add-room" />
          <Stack.Screen name="add-appliance" />
          <Stack.Screen name="room/[roomId]" />
        </Stack>
      </SafeAreaProvider>
    </ThemeProvider>
  );
}