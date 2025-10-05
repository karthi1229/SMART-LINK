import { useRouter } from 'expo-router';
import { createUserWithEmailAndPassword, onAuthStateChanged } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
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
import { auth, db } from '../src/config/firebase';

export default function Register() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Validation functions
  const validateName = (text) => {
    const nameRegex = /^[a-zA-Z\s]+$/;
    return nameRegex.test(text);
  };

  const validatePhone = (text) => {
    const phoneRegex = /^[0-9]+$/;
    return phoneRegex.test(text);
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password) => {
    return password.length >= 8;
  };

  const handleNameChange = (text) => {
    if (validateName(text) || text === '') {
      setName(text);
      setErrors(prev => ({ ...prev, name: '' }));
    }
  };

  const handlePhoneChange = (text) => {
    if (validatePhone(text) || text === '') {
      setPhone(text);
      setErrors(prev => ({ ...prev, phone: '' }));
    }
  };

  const handleEmailChange = (text) => {
    setEmail(text);
    if (text && !validateEmail(text)) {
      setErrors(prev => ({ ...prev, email: 'Please enter a valid email address' }));
    } else {
      setErrors(prev => ({ ...prev, email: '' }));
    }
  };

  const handlePasswordChange = (text) => {
    setPassword(text);
    if (text && !validatePassword(text)) {
      setErrors(prev => ({ ...prev, password: 'Password must be at least 8 characters' }));
    } else {
      setErrors(prev => ({ ...prev, password: '' }));
    }
  };

  const showToast = (message, type = 'error') => {
    Toast.show({
      type: type,
      text1: type === 'success' ? 'Success!' : 'Error',
      text2: message,
      position: 'top',
      visibilityTime: 4000,
      autoHide: true,
      topOffset: 60,
    });
  };

  // Check if user is already authenticated
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        // User is already logged in, redirect to home
        router.replace('/home');
      }
    });

    return () => unsubscribe();
  }, [router]);

  const handleRegister = async () => {
    // Clear previous errors
    setErrors({});

    // Validate all fields
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = 'Name is required';
    } else if (!validateName(name)) {
      newErrors.name = 'Name can only contain letters and spaces';
    }

    if (!phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!validatePhone(phone)) {
      newErrors.phone = 'Phone number can only contain digits';
    } else if (phone.length < 10) {
      newErrors.phone = 'Phone number must be at least 10 digits';
    }

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (!validatePassword(password)) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    // If there are validation errors, show them
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Store user data in Firestore with proper timestamp
      const userData = {
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim().toLowerCase(),
        createdAt: new Date(),
        uid: user.uid,
        lastUpdated: new Date()
      };

      await setDoc(doc(db, 'users', user.uid), userData);
      
      console.log('User data stored successfully:', userData);

      showToast('Account created successfully!', 'success');
      setTimeout(() => {
        router.replace('/home');
      }, 2000);
    } catch (error) {
      console.error('Registration error:', error.message);
      let errorMessage = '';
      
      if (error.code === 'auth/email-already-in-use') {
        errorMessage = 'This email is already registered. Please use a different email.';
      } else if (error.code === 'auth/weak-password') {
        errorMessage = 'Password is too weak. Please choose a stronger password.';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Please enter a valid email address.';
      } else {
        errorMessage = 'Registration failed. Please try again.';
      }
      
      showToast(errorMessage, 'error');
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

        <Text style={styles.headerTitle}>Create Account</Text>

        <View style={styles.headerSpacer} />
      </View>

      {/* Main Content */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Welcome Section */}
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeTitle}>
            Join Smart Link
          </Text>
          <Text style={styles.welcomeSubtitle}>
            Create your account to get started
          </Text>
        </View>

        {/* Form Container */}
        <View style={styles.formContainer}>
          {/* Name Input */}
          <View style={[
            styles.inputWrapper,
            { borderColor: errors.name ? '#ef4444' : '#e5e5e5' }
          ]}>
            <Image source={require('../assets/images/user.png')} style={styles.inputIcon} tintColor="#666" />
            <TextInput 
              placeholder="Full Name" 
              value={name} 
              onChangeText={handleNameChange} 
              style={styles.textInput}
              placeholderTextColor="#666"
              editable={!loading}
            />
          </View>
          {errors.name && (
            <Text style={styles.errorText}>
              {errors.name}
            </Text>
          )}

          {/* Phone Input */}
          <View style={[
            styles.inputWrapper,
            { borderColor: errors.phone ? '#ef4444' : '#e5e5e5' }
          ]}>
            <Image source={require('../assets/images/phone.png')} style={styles.inputIcon} tintColor="#666" />
            <TextInput 
              placeholder="Phone Number" 
              value={phone} 
              onChangeText={handlePhoneChange} 
              style={styles.textInput}
              keyboardType="phone-pad"
              placeholderTextColor="#666"
              editable={!loading}
            />
          </View>
          {errors.phone && (
            <Text style={styles.errorText}>
              {errors.phone}
            </Text>
          )}

          {/* Email Input */}
          <View style={[
            styles.inputWrapper,
            { borderColor: errors.email ? '#ef4444' : '#e5e5e5' }
          ]}>
            <Image source={require('../assets/images/email.png')} style={styles.inputIcon} tintColor="#666" />
            <TextInput 
              placeholder="Email Address" 
              value={email} 
              onChangeText={handleEmailChange} 
              style={styles.textInput}
              keyboardType="email-address"
              placeholderTextColor="#666"
              editable={!loading}
            />
          </View>
          {errors.email && (
            <Text style={styles.errorText}>
              {errors.email}
            </Text>
          )}

          {/* Password Input */}
          <View style={[
            styles.inputWrapper,
            { borderColor: errors.password ? '#ef4444' : '#e5e5e5' }
          ]}>
            <Image source={require('../assets/images/lock.png')} style={styles.inputIcon} tintColor="#666" />
            <TextInput 
              placeholder="Password" 
              value={password} 
              onChangeText={handlePasswordChange} 
              style={styles.textInput}
              secureTextEntry={!showPassword}
              placeholderTextColor="#666"
              editable={!loading}
            />
            <TouchableOpacity 
              onPress={() => setShowPassword(!showPassword)}
              style={styles.showPasswordButton}
            >
              <Text style={styles.showPasswordText}>
                {showPassword ? 'Hide' : 'Show'}
              </Text>
            </TouchableOpacity>
          </View>
          {errors.password && (
            <Text style={styles.errorText}>
              {errors.password}
            </Text>
          )}

          {/* Register Button */}
          <TouchableOpacity 
            style={[
              styles.registerButton,
              { 
                backgroundColor: loading ? '#ccc' : 'black',
                opacity: loading ? 0.7 : 1,
                pointerEvents: loading ? 'none' : 'auto'
              }
            ]}
            onPress={handleRegister}
            disabled={loading}
          >
            <Text style={styles.registerButtonText}>
              {loading ? 'Creating Account...' : 'Create Account'}
            </Text>
          </TouchableOpacity>

          {/* Login Link */}
          <View style={styles.loginLinkContainer}>
            <Text style={styles.loginLinkText}>
              Already have an account?{' '}
            </Text>
            <TouchableOpacity onPress={() => router.push('/login')}>
              <Text style={styles.loginLinkButton}>
                Sign In
              </Text>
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
  scrollView: {
    flex: 1,
  },
  welcomeSection: {
    paddingHorizontal: 24,
    paddingVertical: 32,
    alignItems: 'center',
  },
  welcomeTitle: {
    fontSize: 28,
    fontFamily: 'Montserrat-Bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 16,
    fontFamily: 'Montserrat-Regular',
    color: 'white',
    textAlign: 'center',
    opacity: 0.9,
  },
  formContainer: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 16,
    paddingHorizontal: 16,
    paddingVertical: 4,
  },
  inputIcon: {
    width: 20,
    height: 20,
    marginRight: 12,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Montserrat-Regular',
    color: 'black',
    paddingVertical: 16,
  },
  showPasswordButton: {
    padding: 8,
  },
  showPasswordText: {
    color: '#666',
    fontFamily: 'Montserrat-Regular',
    fontSize: 14,
  },
  errorText: {
    color: '#ef4444',
    fontFamily: 'Montserrat-Regular',
    fontSize: 14,
    marginTop: -12,
    marginBottom: 8,
    marginLeft: 4,
  },
  registerButton: {
    backgroundColor: 'black',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    marginTop: 8,
    marginBottom: 24,
  },
  registerButtonText: {
    color: 'white',
    fontFamily: 'Montserrat-Bold',
    fontSize: 18,
    textAlign: 'center',
  },
  loginLinkContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  loginLinkText: {
    color: 'white',
    fontFamily: 'Montserrat-Regular',
    fontSize: 16,
  },
  loginLinkButton: {
    color: 'black',
    fontFamily: 'Montserrat-Bold',
    fontSize: 16,
  },
});