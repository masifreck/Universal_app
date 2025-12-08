import {View, Text, StyleSheet, Image} from 'react-native';
import React, {useEffect} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LottieView from 'lottie-react-native'; // ✅ import Lottie
import { darkBlue, Width } from '../Components/constant';

let globalusername;
let globalpassword;

const Splash = ({navigation}) => {
  useEffect(() => {
    setTimeout(getLoginDetails, 3000);
  }, []);

  const getLoginDetails = async () => {
    let Token = await AsyncStorage.getItem('token');
    if (Token ) {
      globalusername = Token;
      globalpassword = '';
      //console.log("i got admin password logging directly", Token, password);
      navigation.replace('Dashboard');
    } else {
      navigation.replace('Login');
    }
  };

  return (
    <View style={styles.container}>
      {/* Lottie background animation */}
      
      <LottieView
        source={require('../Assets/splashanimation.json')}
        autoPlay
        loop
        style={StyleSheet.absoluteFillObject}
        
      />

      {/* Overlay Texts */}
      <View style={styles.header}>
        <Image source={require('../Assets/Images/company-logo.png')} style={{width:100,height:100}}/>
        <Text style={styles.title}>UNIVERSAL LOGISTICS</Text>
      </View>

   
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff', // fallback color
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  header: {
    marginTop: 60,
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
    justifyContent:'center',
    alignItems:'center'
  },
  title: {
    fontSize: 22,
    color: darkBlue,
    fontWeight: 'bold',
    textAlign: 'center',
  },

});

export { globalusername, globalpassword };
export default Splash;