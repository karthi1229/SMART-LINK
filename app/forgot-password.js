// app/forgot-password.js
import { useRouter } from 'expo-router';
import { onAuthStateChanged, sendPasswordResetEmail } from 'firebase/auth';
import { useEffect, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import Toast from 'react-native-toast-message';
import { auth } from '../src/config/firebase';

export default function ForgotPassword() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Check if user is already authenticated
  useEffect(() => {
    console.log('🔧 Firebase auth initialized:', auth);
    console.log('🔧 Auth app:', auth.app);
    console.log('🔧 Project ID:', auth.app.options.projectId);
    console.log('🔧 Auth Domain:', auth.app.options.authDomain);
    
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        // User is already logged in, redirect to home
        router.replace('/home');
      }
    });

    return () => unsubscribe();
  }, [router]);

  // Email validation function
  const isValidGmail = (email) => {
    // More flexible email validation for testing
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  };

  const handleReset = async () => {
    // Clear previous errors
    setError('');
    
    // Validate email
    if (!email.trim()) {
      setError('Please enter your email address');
      return;
    }

    if (!isValidGmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setLoading(true);
    console.log('🔍 Starting password reset for:', email);
    console.log('🔥 Firebase auth object:', auth);

    try {
      console.log('📤 Calling sendPasswordResetEmail...');
      console.log('📤 Email to send to:', email);
      console.log('📤 Auth object:', auth);
      console.log('📤 Auth app name:', auth.app.name);
      
      await sendPasswordResetEmail(auth, email);
      console.log('✅ Password reset email sent successfully!');
      console.log('📧 Check your email inbox and spam folder');
      console.log('📧 Email should be from: noreply@smartlink-d2caa.firebaseapp.com');
      
      // Show toast notification
      Toast.show({
        type: 'success',
        text1: 'Check your mail 📧',
        text2: 'Password reset link sent to your email',
        position: 'top',
        visibilityTime: 4000,
        autoHide: true,
        topOffset: 60,
      });

      // Navigate back to login after a short delay
      setTimeout(() => {
        router.push('/login');
      }, 2000);
    } catch (error) {
      console.error('❌ Password reset error:', error);
      console.error('❌ Error code:', error.code);
      console.error('❌ Error message:', error.message);
      
      let errorMessage = 'Failed to send reset link. Please try again.';
      
      switch (error.code) {
        case 'auth/user-not-found':
          errorMessage = 'No account found with this email address. Please check your email or create a new account.';
          break;
        case 'auth/invalid-email':
          errorMessage = 'Please enter a valid email address.';
          break;
        case 'auth/too-many-requests':
          errorMessage = 'Too many requests. Please try again later.';
          break;
        case 'auth/network-request-failed':
          errorMessage = 'Network error. Please check your internet connection.';
          break;
        case 'auth/invalid-credential':
          errorMessage = 'Invalid email address. Please check your email.';
          break;
        default:
          errorMessage = error.message || 'An error occurred. Please try again.';
      }
      
      setError(errorMessage);
      
      // Show error toast notification
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: errorMessage,
        position: 'top',
        visibilityTime: 4000,
        autoHide: true,
        topOffset: 60,
      });
    } finally {
      setLoading(false);
    }
  };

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

        <Text style={styles.headerTitle}>Reset Password</Text>

        <View style={styles.headerSpacer} />
      </View>

      {/* Main Content */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Welcome Section */}
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeTitle}>
            Forgot Password? 🔐
          </Text>
          <Text style={styles.welcomeSubtitle}>
            Enter your email to receive reset instructions
          </Text>
        </View>

        {/* Form Container */}
        <View style={styles.formContainer}>
          {/* Email Input */}
          <View style={[
            styles.inputContainer, 
            { borderColor: error ? '#ef4444' : '#e5e5e5' }
          ]}>
            <Image source={require('../assets/images/email.png')} style={styles.inputIcon} tintColor="#666" />
            <TextInput 
              placeholder="Enter your email address" 
              value={email} 
              onChangeText={(text) => {
                setEmail(text);
                setError(''); // Clear error when user types
              }} 
              style={styles.input} 
              keyboardType="email-address"
              placeholderTextColor="#666"
              editable={!loading}
            />
          </View>

          {/* Error Message */}
          {error ? (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          {/* Reset Button */}
          <TouchableOpacity 
            style={[
              styles.button, 
              { 
                backgroundColor: loading ? '#ccc' : 'black',
                opacity: loading ? 0.7 : 1,
                pointerEvents: loading ? 'none' : 'auto'
              }
            ]} 
            onPress={handleReset}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? 'Sending...' : 'Send Reset Link'}
            </Text>
          </TouchableOpacity>

          {/* Info Text */}
          <View style={styles.infoContainer}>
            <Text style={styles.infoText}>
              📧 We'll send a password reset link to your email address
            </Text>
          </View>

          {/* Back to Login Link */}
          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>Remember your password? </Text>
            <TouchableOpacity 
              onPress={() => router.push('/login')}
              style={{ pointerEvents: 'auto' }}
            >
              <Text style={styles.loginLink}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
      
      {/* Toast Component */}
      <Toast />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#737373',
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
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    elevation: 4,
  },
  backButton: {
    padding: 8,
  },
  backIcon: {
    width: 24,
    height: 24,
  },
  headerTitle: {
    color: 'black',
    fontFamily: 'Montserrat-Bold',
    fontSize: 20,
  },
  headerSpacer: {
    width: 24,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 32,
  },
  welcomeSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  welcomeTitle: {
    fontSize: 30,
    fontFamily: 'Montserrat-Bold',
    color: 'white',
    marginBottom: 8,
    textAlign: 'center',
  },
  welcomeSubtitle: {
    fontSize: 18,
    fontFamily: 'Montserrat-Regular',
    color: 'white',
    opacity: 0.9,
    textAlign: 'center',
  },
  formContainer: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    marginBottom: 32,
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    elevation: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    marginBottom: 20,
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  inputIcon: {
    width: 20,
    height: 20,
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Montserrat-Regular',
    color: 'black',
    paddingVertical: 16,
  },
  button: { 
    backgroundColor: 'black', 
    paddingVertical: 18, 
    paddingHorizontal: 24,
    borderRadius: 12, 
    width: '100%', 
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
    elevation: 4,
  },
  buttonText: { 
    color: 'white', 
    fontFamily: 'Montserrat-Bold', 
    fontSize: 18 
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  loginText: {
    fontSize: 16,
    fontFamily: 'Montserrat-Regular',
    color: '#666',
  },
  loginLink: {
    fontSize: 16,
    fontFamily: 'Montserrat-Bold',
    color: 'black',
  },
  errorContainer: {
    marginBottom: 15,
    paddingHorizontal: 5,
  },
  errorText: {
    color: '#ef4444',
    fontSize: 14,
    fontFamily: 'Montserrat-Regular',
    textAlign: 'center',
  },
  infoContainer: {
    marginTop: 15,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  infoText: {
    fontSize: 14,
    fontFamily: 'Montserrat-Regular',
    textAlign: 'center',
    lineHeight: 20,
    color: '#666',
  },
});
