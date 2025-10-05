// app/settings.js
import { useRouter } from 'expo-router';
import { signOut } from 'firebase/auth';
import React, { useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { auth } from '../src/config/firebase';
import { useTheme } from '../src/context/ThemeContext';

export default function Settings() {
  const router = useRouter();
  const { theme, isDark, toggleTheme } = useTheme();
  const [notifications, setNotifications] = useState(true);
  const [autoSync, setAutoSync] = useState(true);
  const [locationServices, setLocationServices] = useState(false);
  const [dataUsage, setDataUsage] = useState(false);
  const [analytics, setAnalytics] = useState(true);

  const handleLanguageChange = () => {
    Alert.alert('Language', 'Language selection feature coming soon!');
  };

  const handleAccountManagement = () => {
    Alert.alert('Account', 'Account management feature coming soon!');
  };

  const handleAbout = () => {
    Alert.alert('About SmartLink', 'Version 1.0.0\n\nA modern smart home control application with beautiful UI and intuitive controls.');
  };

  const handleHelp = () => {
    Alert.alert('Help', 'Help and support feature coming soon!');
  };

  const handleFeedback = () => {
    Alert.alert('Feedback', 'Feedback feature coming soon!');
  };

  const handlePrivacyPolicy = () => {
    Alert.alert('Privacy Policy', 'Privacy policy feature coming soon!');
  };

  const handleTerms = () => {
    Alert.alert('Terms of Service', 'Terms of service feature coming soon!');
  };

  const handleSecurity = () => {
    Alert.alert('Security Settings', 'Security settings feature coming soon!');
  };

  const handlePrivacySettings = () => {
    Alert.alert('Privacy Settings', 'Privacy settings feature coming soon!');
  };

  const handleDataManagement = () => {
    Alert.alert('Data Management', 'Data management feature coming soon!');
  };

  const handleBackup = () => {
    Alert.alert('Backup & Restore', 'Backup and restore feature coming soon!');
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            try {
              await signOut(auth);
              router.replace('/login');
            } catch (error) {
              Alert.alert('Error', 'Failed to logout. Please try again.');
            }
          },
        },
      ]
    );
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'This action cannot be undone. Are you sure you want to delete your account?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            Alert.alert('Delete Account', 'Account deletion feature coming soon!');
          },
        },
      ]
    );
  };

  const SettingItem = ({ icon, label, subtext, right, onPress }) => (
    <TouchableOpacity 
      style={[styles.settingItem, { borderBottomColor: theme.colors.border }]} 
      onPress={onPress} 
      disabled={!onPress}
    >
      <View style={[styles.settingIcon, { backgroundColor: theme.colors.accent }]}>
        <Image source={icon} style={[styles.icon, { tintColor: theme.colors.textSecondary }]} />
      </View>
      <View style={styles.settingContent}>
        <Text style={[styles.settingLabel, { color: theme.colors.text }]}>{label}</Text>
        {subtext && <Text style={[styles.settingSubtext, { color: theme.colors.textSecondary }]}>{subtext}</Text>}
      </View>
      <View style={styles.settingRight}>
        {right}
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: theme.colors.surface }]}>
          <TouchableOpacity 
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Image source={require('../assets/images/back-arrow.png')} style={[styles.backIcon, { tintColor: theme.colors.text }]} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: theme.colors.text }]}>Settings</Text>
          <View style={styles.headerSpacer} />
        </View>

        {/* Theme Settings */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Appearance</Text>
          <View style={[styles.settingsCard, { backgroundColor: theme.colors.surface }]}>
            <SettingItem
              icon={require('../assets/images/theme.png')}
              label="Dark Mode"
              subtext={isDark ? "Dark theme is enabled" : "Light theme is enabled"}
              right={
                <Switch
                  value={isDark}
                  onValueChange={toggleTheme}
                  trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                  thumbColor={isDark ? theme.colors.secondary : '#f4f3f4'}
                />
              }
            />
          </View>
        </View>

        {/* Notifications */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Notifications</Text>
          <View style={[styles.settingsCard, { backgroundColor: theme.colors.surface }]}>
            <SettingItem
              icon={require('../assets/images/bell.png')}
              label="Push Notifications"
              subtext="Receive notifications about your devices"
              right={
                <Switch
                  value={notifications}
                  onValueChange={setNotifications}
                  trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                  thumbColor={notifications ? theme.colors.secondary : '#f4f3f4'}
                />
              }
            />
          </View>
        </View>

        {/* Device Settings */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Device Settings</Text>
          <View style={[styles.settingsCard, { backgroundColor: theme.colors.surface }]}>
            <SettingItem
              icon={require('../assets/images/sync.png')}
              label="Auto Sync"
              subtext="Automatically sync device states"
              right={
                <Switch
                  value={autoSync}
                  onValueChange={setAutoSync}
                  trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                  thumbColor={autoSync ? theme.colors.secondary : '#f4f3f4'}
                />
              }
            />
            <SettingItem
              icon={require('../assets/images/location.png')}
              label="Location Services"
              subtext="Use location for smart features"
              right={
                <Switch
                  value={locationServices}
                  onValueChange={setLocationServices}
                  trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                  thumbColor={locationServices ? theme.colors.secondary : '#f4f3f4'}
                />
              }
            />
          </View>
        </View>

        {/* Security & Privacy */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Security & Privacy</Text>
          <View style={[styles.settingsCard, { backgroundColor: theme.colors.surface }]}>
            <SettingItem
              icon={require('../assets/images/security.png')}
              label="Security"
              subtext="Password, 2FA, Login activity"
              right={<Image source={require('../assets/images/arrow-right.png')} style={[styles.arrowIcon, { tintColor: theme.colors.textSecondary }]} />}
              onPress={handleSecurity}
            />
            <SettingItem
              icon={require('../assets/images/privacy.png')}
              label="Privacy Settings"
              subtext="Data usage, Permissions"
              right={<Image source={require('../assets/images/arrow-right.png')} style={[styles.arrowIcon, { tintColor: theme.colors.textSecondary }]} />}
              onPress={handlePrivacySettings}
            />
            <SettingItem
              icon={require('../assets/images/sync.png')}
              label="Data Management"
              subtext="Export, Import, Clear data"
              right={<Image source={require('../assets/images/arrow-right.png')} style={[styles.arrowIcon, { tintColor: theme.colors.textSecondary }]} />}
              onPress={handleDataManagement}
            />
          </View>
        </View>

        {/* Account Settings */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Account</Text>
          <View style={[styles.settingsCard, { backgroundColor: theme.colors.surface }]}>
            <SettingItem
              icon={require('../assets/images/language.png')}
              label="Language"
              subtext="English"
              right={<Image source={require('../assets/images/arrow-right.png')} style={[styles.arrowIcon, { tintColor: theme.colors.textSecondary }]} />}
              onPress={handleLanguageChange}
            />
            <SettingItem
              icon={require('../assets/images/user.png')}
              label="Account Management"
              subtext="Manage your account settings"
              right={<Image source={require('../assets/images/arrow-right.png')} style={[styles.arrowIcon, { tintColor: theme.colors.textSecondary }]} />}
              onPress={handleAccountManagement}
            />
            <SettingItem
              icon={require('../assets/images/sync.png')}
              label="Backup & Restore"
              subtext="Backup your data"
              right={<Image source={require('../assets/images/arrow-right.png')} style={[styles.arrowIcon, { tintColor: theme.colors.textSecondary }]} />}
              onPress={handleBackup}
            />
          </View>
        </View>

        {/* Support */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Support</Text>
          <View style={[styles.settingsCard, { backgroundColor: theme.colors.surface }]}>
            <SettingItem
              icon={require('../assets/images/help.png')}
              label="Help & Support"
              subtext="Get help with using the app"
              right={<Image source={require('../assets/images/arrow-right.png')} style={[styles.arrowIcon, { tintColor: theme.colors.textSecondary }]} />}
              onPress={handleHelp}
            />
            <SettingItem
              icon={require('../assets/images/feedback.png')}
              label="Send Feedback"
              subtext="Help us improve the app"
              right={<Image source={require('../assets/images/arrow-right.png')} style={[styles.arrowIcon, { tintColor: theme.colors.textSecondary }]} />}
              onPress={handleFeedback}
            />
          </View>
        </View>

        {/* Account Actions */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Account Actions</Text>
          <View style={[styles.settingsCard, { backgroundColor: theme.colors.surface }]}>
            <SettingItem
              icon={require('../assets/images/logout.png')}
              label="Logout"
              subtext="Sign out of your account"
              onPress={handleLogout}
            />
            <SettingItem
              icon={require('../assets/images/delete.png')}
              label="Delete Account"
              subtext="Permanently delete your account"
              onPress={handleDeleteAccount}
            />
          </View>
        </View>

        {/* Legal */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Legal</Text>
          <View style={[styles.settingsCard, { backgroundColor: theme.colors.surface }]}>
            <SettingItem
              icon={require('../assets/images/privacy.png')}
              label="Privacy Policy"
              subtext="How we protect your data"
              right={<Image source={require('../assets/images/arrow-right.png')} style={[styles.arrowIcon, { tintColor: theme.colors.textSecondary }]} />}
              onPress={handlePrivacyPolicy}
            />
            <SettingItem
              icon={require('../assets/images/terms.png')}
              label="Terms of Service"
              subtext="Terms and conditions"
              right={<Image source={require('../assets/images/arrow-right.png')} style={[styles.arrowIcon, { tintColor: theme.colors.textSecondary }]} />}
              onPress={handleTerms}
            />
          </View>
        </View>

        {/* About */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>About</Text>
          <View style={[styles.settingsCard, { backgroundColor: theme.colors.surface }]}>
            <SettingItem
              icon={require('../assets/images/info.png')}
              label="About SmartLink"
              subtext="Version 1.0.0"
              right={<Image source={require('../assets/images/arrow-right.png')} style={[styles.arrowIcon, { tintColor: theme.colors.textSecondary }]} />}
              onPress={handleAbout}
            />
          </View>
        </View>

        {/* Theme Preview */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Theme Preview</Text>
          <View style={[styles.themePreview, { backgroundColor: theme.colors.surface }]}>
            <Text style={[styles.previewTitle, { color: theme.colors.text }]}>
              Current Theme: {isDark ? 'Dark Mode' : 'Light Mode'}
            </Text>
            <Text style={[styles.previewDescription, { color: theme.colors.textSecondary }]}>
              {isDark 
                ? 'Dark theme provides better viewing in low light conditions and reduces eye strain.'
                : 'Light theme provides better readability in bright environments and saves battery on OLED screens.'
              }
            </Text>
            <View style={[styles.colorPreview, { backgroundColor: theme.colors.primary }]}>
              <Text style={[styles.colorText, { color: theme.colors.secondary }]}>
                Primary Color
              </Text>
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
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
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
    marginBottom: 16,
  },
  settingsCard: {
    borderRadius: 16,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  icon: {
    width: 20,
    height: 20,
  },
  settingContent: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontFamily: 'Montserrat-Bold',
    marginBottom: 4,
  },
  settingSubtext: {
    fontSize: 14,
    fontFamily: 'Montserrat-Regular',
  },
  settingRight: {
    marginLeft: 16,
  },
  arrowIcon: {
    width: 16,
    height: 16,
  },
  themePreview: {
    borderRadius: 16,
    padding: 20,
  },
  previewTitle: {
    fontSize: 18,
    fontFamily: 'Montserrat-Bold',
    marginBottom: 8,
  },
  previewDescription: {
    fontSize: 14,
    fontFamily: 'Montserrat-Regular',
    lineHeight: 20,
    marginBottom: 16,
  },
  colorPreview: {
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  colorText: {
    fontSize: 14,
    fontFamily: 'Montserrat-Bold',
  },
});