import React, {useEffect, useState,useCallback} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  StatusBar,
  LogBox,
  Alert,BackHandler,Image
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import {useFocusEffect} from '@react-navigation/native';
import {useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {AlertNotificationRoot} from 'react-native-alert-notification';
import {showDialog, showToast} from '../Components/Notifications';
import { baseColor1 } from '../Components/constant';

const Login = () => {

  useFocusEffect(
      useCallback(() => {
        const onBackPress = () => {
          Alert.alert(
            'Exit App',
            'Are you sure you want to exit from Universal Logistics App?',
            [
              { text: 'Cancel', style: 'cancel' },
              {
                text: 'Yes',
                onPress: () => BackHandler.exitApp(),
              },
            ],
          );
  
          return true; // ✅ prevent default back action
        };
  
        BackHandler.addEventListener('hardwareBackPress', onBackPress);
  
        return () =>
          BackHandler.removeEventListener('hardwareBackPress', onBackPress);
      }, []),
    );
  const [userID, setUserID] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();

  const handleUserIDChange = text => {
    setUserID(text);
  };

  const handlePasswordChange = text => {
    setPassword(text);
  };

const handleLogin = async () => {
  if (!userID.trim()) {
    Alert.alert('Error', 'Please enter your User ID');
    return;
  }

  if (!password.trim()) {
    Alert.alert('Error', 'Please enter your Password');
    return;
  }

  setLoading(true);

  try {
    const response = await fetch(
      'http://universal.runasp.net/api/Account/login',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          Username: userID,
          Password: password,
        }),
      }
    );

    // ✅ Read as TEXT first
    const responseText = await response.text();

    let data = null;

    // ✅ Try parsing JSON
    try {
      data = JSON.parse(responseText);
    } catch {
      data = null; // plain text response
    }

    // ✅ SUCCESS CASE
    if (response.ok && data?.token) {
      await AsyncStorage.setItem('token', data.token);
      await AsyncStorage.setItem('userID', userID);

      Alert.alert('Success', 'Login successful');
      navigation.replace('Dashboard');
      return;
    }

    // ✅ ERROR CASES
    let errorMessage =
      data?.message ||           // JSON error
      responseText ||            // Plain text error
      'Login failed. Please try again.';

    Alert.alert('Login Failed', errorMessage);

  } catch (error) {
    Alert.alert(
      'Network Error',
      error.message || 'Please check your internet connection'
    );
    console.log(error);
  } finally {
    setLoading(false);
  }
};




  
return (
  <AlertNotificationRoot>
    <View style={styles.container}>
      <StatusBar backgroundColor="#0F4C75" barStyle="light-content" />

      {/* HEADER / BRANDING */}
      <View style={styles.header}>
        <Image
          source={require('../Assets/Images/company-logo.png')} // 🔴 replace with your logo path
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.companyName}>Universal Logistics</Text>
        <Text style={styles.tagline}>Moving Business Forward</Text>
      </View>

      {/* LOGIN CARD */}
      <View style={styles.card}>
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Sign in to continue</Text>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="👤 User Name"
            placeholderTextColor="#6B7280"
            value={userID}
            onChangeText={handleUserIDChange}
          />
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder=" 🔒 Password"
            placeholderTextColor="#6B7280"
            secureTextEntry
            value={password}
            onChangeText={handlePasswordChange}
          />
        </View>

        <TouchableOpacity
          style={styles.submitbtn}
          onPress={handleLogin}
          disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.btnText}>LOGIN</Text>
          )}
        </TouchableOpacity>
      </View>

      <Text style={styles.footerText}>© Universal Logistics</Text>
    </View>
  </AlertNotificationRoot>
);
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },

  header: {
    alignItems: 'center',
    marginBottom: 30,
  },

  logo: {
    width: 80,
    height: 80,
    marginBottom: 10,
  },

  companyName: {
    fontSize: 22,
    fontFamily: 'PoppinsBold',
    color: '#0F4C75',
  },

  tagline: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },

  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: {width: 0, height: 4},
    elevation: 5,
    paddingVertical:30
  },

  title: {
    fontSize: 24,
    fontFamily: 'PoppinsBold',
    color: '#111827',
  },

  subtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 20,
  },

  inputContainer: {
    backgroundColor: '#F1F5F9',
    borderRadius: 8,
    marginBottom: 15,
  },

  input: {
    height: 55,
    paddingHorizontal: 12,
    color: '#111827',
    fontSize: 14,
    fontFamily: 'PoppinsMedium',
  },

  submitbtn: {
    height: 48,
    backgroundColor: '#0F4C75',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  btnText: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'PoppinsBold',
    letterSpacing: 1,
  },

  footerText: {
    textAlign: 'center',
    color: '#9CA3AF',
    fontSize: 11,
    marginTop: 30,
  },
});


export default Login;
