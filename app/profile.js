// app/profile.js
import { useRouter } from 'expo-router';
import { doc, getDoc } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { auth, db } from '../src/config/firebase';

export default function Profile() {
  const router = useRouter();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Helper function to format date
  const formatDate = (dateField) => {
    if (!dateField) return 'Unknown';
    
    try {
      let date;
      if (dateField.seconds) {
        // Firestore timestamp
        date = new Date(dateField.seconds * 1000);
      } else if (dateField.toDate) {
        // Firestore timestamp object
        date = dateField.toDate();
      } else {
        // Regular Date object
        date = new Date(dateField);
      }
      
      return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
    } catch (error) {
      console.error('Error formatting date:', error);
      return 'Unknown';
    }
  };

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const user = auth.currentUser;
        if (!user) {
          setLoading(false);
          return;
        }

        const docRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          setUserData(data);
        } else {
          setUserData(null);
        }
      } catch (error) {
        console.error('Error fetching user data:', error.message);
        setUserData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  if (loading) {
    return (
        <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#000" />
        </View>
    );
  }

  if (!userData) {
    return (
        <View style={styles.container}>
          <Text style={styles.errorText}>No user data found</Text>
        </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Image source={require('../assets/images/back-arrow.png')} style={styles.backIcon} tintColor="black" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Profile</Text>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.profileImageContainer}>
            <Image
              source={require('../assets/images/user.png')}
              style={styles.profileImage}
            />
            <TouchableOpacity style={styles.editImageButton}>
              <Image source={require('../assets/images/camera.png')} style={styles.editIcon} />
            </TouchableOpacity>
          </View>
          <Text style={styles.name}>{userData.name}</Text>
          <Text style={styles.email}>{userData.email}</Text>
          <Text style={styles.memberSince}>
            Member since {formatDate(userData.createdAt)}
          </Text>
        </View>

        {/* Personal Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personal Information</Text>
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <View style={styles.infoIcon}>
                <Image source={require('../assets/images/user.png')} style={styles.icon} />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Full Name</Text>
                <Text style={styles.infoValue}>{userData.name}</Text>
              </View>
              <TouchableOpacity style={styles.editButton}>
                <Image source={require('../assets/images/edit.png')} style={styles.editIcon} />
              </TouchableOpacity>
            </View>
            
            <View style={styles.infoRow}>
              <View style={styles.infoIcon}>
                <Image source={require('../assets/images/email.png')} style={styles.icon} />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Email Address</Text>
                <Text style={styles.infoValue}>{userData.email}</Text>
              </View>
              <TouchableOpacity style={styles.editButton}>
                <Image source={require('../assets/images/edit.png')} style={styles.editIcon} />
              </TouchableOpacity>
            </View>

            <View style={styles.infoRow}>
              <View style={styles.infoIcon}>
                <Image source={require('../assets/images/phone.png')} style={styles.icon} />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Phone Number</Text>
                <Text style={styles.infoValue}>{userData.phone || 'Not provided'}</Text>
              </View>
              <TouchableOpacity style={styles.editButton}>
                <Image source={require('../assets/images/edit.png')} style={styles.editIcon} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Account Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account Settings</Text>
          <View style={styles.settingsCard}>
            <TouchableOpacity 
              style={styles.settingItem}
              onPress={() => router.push('/settings')}
            >
              <View style={styles.settingIcon}>
                <Image source={require('../assets/images/setting.png')} style={styles.icon} />
              </View>
              <View style={styles.settingContent}>
                <Text style={styles.settingLabel}>Settings</Text>
                <Text style={styles.settingSubtext}>App preferences and configuration</Text>
              </View>
              <Image source={require('../assets/images/arrow-right.png')} style={styles.arrowIcon} />
            </TouchableOpacity>
          </View>
        </View>


        {/* App Statistics */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App Statistics</Text>
          <View style={styles.statsCard}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>6</Text>
              <Text style={styles.statLabel}>Rooms</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>24</Text>
              <Text style={styles.statLabel}>Devices</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>156</Text>
              <Text style={styles.statLabel}>Commands</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
    container: { 
      flex: 1, 
    backgroundColor: '#737373', // neutral-500
    },
    loadingContainer: { 
      flex: 1, 
      justifyContent: 'center', 
    alignItems: 'center',
    backgroundColor: '#737373',
    },
    errorText: { 
      fontSize: 18, 
    color: 'white', 
    textAlign: 'center',
    fontFamily: 'Montserrat-Regular',
  },
  scrollView: {
    flex: 1,
  },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      paddingTop: 60,
      paddingBottom: 20,
      backgroundColor: '#737373',
    },
    backButton: {
      padding: 8,
    },
    backIcon: {
      width: 24,
      height: 24,
    },
    headerTitle: {
      fontSize: 20,
      fontFamily: 'Montserrat-Bold',
      color: 'white',
      textAlign: 'center',
    },
    headerSpacer: {
      width: 40,
    },
  section: {
    paddingHorizontal: 20,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Montserrat-Bold',
    color: 'white',
    marginBottom: 16,
  },
    profileCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 24,
      alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 20,
    },
    profileImageContainer: {
      position: 'relative',
    marginBottom: 16,
    },
    profileImage: { 
    width: 100,
    height: 100,
    borderRadius: 50,
    },
    editImageButton: {
      position: 'absolute',
      bottom: 0,
      right: 0,
    backgroundColor: 'black',
    borderRadius: 16,
    padding: 8,
    },
    editIcon: {
    width: 16,
    height: 16,
    tintColor: 'white',
    },
    name: { 
      fontSize: 24, 
    fontFamily: 'Montserrat-Bold',
    color: 'black',
    marginBottom: 8,
    },
    email: {
      fontSize: 16,
    fontFamily: 'Montserrat-Regular',
    color: '#666',
      marginBottom: 4,
    },
    memberSince: {
      fontSize: 14,
    fontFamily: 'Montserrat-Regular',
    color: '#999',
  },
    infoCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    },
    infoRow: {
      flexDirection: 'row',
      alignItems: 'center',
    paddingVertical: 16,
      borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    },
    infoIcon: {
      width: 40,
      height: 40,
      borderRadius: 20,
    backgroundColor: '#f8f8f8',
      justifyContent: 'center',
      alignItems: 'center',
    marginRight: 16,
    },
    icon: {
      width: 20,
      height: 20,
    tintColor: '#666',
    },
    infoContent: {
      flex: 1,
    },
    infoLabel: {
      fontSize: 14,
    fontFamily: 'Montserrat-Regular',
    color: '#666',
    marginBottom: 4,
    },
    infoValue: {
      fontSize: 16,
    fontFamily: 'Montserrat-Bold',
    color: 'black',
    },
    editButton: {
      padding: 8,
    },
    settingsCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    },
    settingItem: {
      flexDirection: 'row',
      alignItems: 'center',
    padding: 16,
      borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    },
    settingIcon: {
      width: 40,
      height: 40,
      borderRadius: 20,
    backgroundColor: '#f8f8f8',
      justifyContent: 'center',
      alignItems: 'center',
    marginRight: 16,
    },
    settingContent: {
      flex: 1,
    },
    settingLabel: {
      fontSize: 16,
    fontFamily: 'Montserrat-Bold',
    color: 'black',
    marginBottom: 4,
    },
    settingSubtext: {
      fontSize: 14,
    fontFamily: 'Montserrat-Regular',
    color: '#666',
    },
    arrowIcon: {
    width: 16,
    height: 16,
    tintColor: '#999',
  },
    statsCard: {
    backgroundColor: 'white',
    borderRadius: 16,
      padding: 20,
      flexDirection: 'row',
    justifyContent: 'space-around',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    },
    statItem: {
      alignItems: 'center',
    },
    statNumber: {
      fontSize: 24,
    fontFamily: 'Montserrat-Bold',
    color: 'black',
      marginBottom: 4,
    },
    statLabel: {
      fontSize: 14,
    fontFamily: 'Montserrat-Regular',
    color: '#666',
    },
    statDivider: {
      width: 1,
    backgroundColor: '#e0e0e0',
    },
  });