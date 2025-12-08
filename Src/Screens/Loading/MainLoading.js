import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
} from 'react-native';
import React, {useState} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';
import Searching from '../../Components/Searching';
import { textColor } from '../../Components/constant';

const MainLoading = () => {
  const navigation = useNavigation();

  const [gpNo, setGpNo] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchLoadingTrip = async (targetScreen) => {
    if (!gpNo?.trim()) {
      Alert.alert('Validation', 'Please enter GP No');
      return;
    }

    setLoading(true);

    try {
      // ✅ Get token
      const Token = await AsyncStorage.getItem('token');

      if (!Token) {
       navigation.replace('Login');
       Alert.alert('Session Expired', 'Please login again');
        return;
      }

      const response = await fetch(
        `http://universal.runasp.net/api/Loading/getloadingtrip?gpno=${gpNo}`,
        {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${Token}`,
            'Content-Type': 'application/json',
          },
        },
      );
//console.log('Response Status:', response);
      // ✅ Handle 401 globally
      if (response.status === 401) {
        await AsyncStorage.clear();
        Alert.alert('Session Expired', 'Please login again');
        navigation.replace('Login');
        return;
      }

      if (!response.ok) {
        throw new Error('Request failed');
      }

      const json = await response.json();

      if (!json?.result) {
        Alert.alert('Not Found', 'No loading trip found');
        return;
      }

      // ✅ Navigate with API data
      navigation.navigate(targetScreen, {
        loadingData: json.result,
      });
    } catch (error) {
      console.log('Fetch Error:', error);
      Alert.alert('Error', 'Network request failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <View style={styles.container}>
      {loading ? (
        <Searching />
      ) : (
        <View style={{justifyContent:'center',backgroundColor:'white',padding:20,borderRadius:16,elevation:5,paddingVertical:40}}>
        <Image source={require('../../Assets/Images/unloading.png')} style={{width:100,height:100,alignSelf:'center',marginBottom:20}}/>
          <Text style={styles.title}>🚚 Loading Status</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter GP No"
        keyboardType="numeric"
        value={gpNo}
        onChangeText={setGpNo}
      />
          <TouchableOpacity
            style={styles.btn}
            onPress={() => fetchLoadingTrip('loadingdetails')}>
            <Text style={styles.btnText}>👁️ Show Details</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, styles.updateBtn]}
            onPress={() => fetchLoadingTrip('updateloading')}>
            <Text style={styles.btnText}>✏️ Update</Text>
          </TouchableOpacity>
        </View>
      )}
      
    </View>
     <Text style={styles.footerText}>© Universal Logistics</Text>
      </>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f7fa',
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 20,
    textAlign: 'center',
    color : textColor
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
    marginBottom: 20,
    color: 'black',
    fontSize: 16,
    fontWeight: '500',
  },
  btn: {
    backgroundColor: '#2596be',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: 'center',
  },
  updateBtn: {
    backgroundColor: '#f59e0b',
  },
  btnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
   footerText: {
    textAlign: 'center',
    color: '#9CA3AF',
    fontSize: 11,
    marginTop: 10,
  },
});


export default MainLoading;
