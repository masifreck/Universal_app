import React, {useState, useEffect, useRef, useId} from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  ActivityIndicator,
  Animated,
  StatusBar,
} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import {showDialog, showToast} from '../Components/Notifications';
import {
  ALERT_TYPE,
  Dialog,
  AlertNotificationRoot,
  Toast,
} from 'react-native-alert-notification';
import AsyncStorage from '@react-native-async-storage/async-storage';
const Loading = () => {
  const navigation = useNavigation();
  const [ChallanNo, setChallanNo] = useState('');
  const [hasBorder, sethasBorder] = useState(false);

  const [UserId, setUserId] = useState(null);
  const now = new Date();
  console.log(now);

  useEffect(() => {
    const getLoginDetails = async () => {
      let UserId = await AsyncStorage.getItem('UserId');
      setUserId(UserId);
    };
    getLoginDetails();
  }, []);

  const HandleSubmit = async () => {
    if (ChallanNo.length === 0) {
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'ERROR',
        textBody: 'Enter Challan Number',
      });
    } else {
      setChallanNo('');
      const requestOptions = {
        method: 'GET',
        redirect: 'follow',
      };

      fetch(
        `http://avaneesh.tranzol.com//api/ApiLoadingTripDetails/GetLoading?lrno=${ChallanNo}`,
        requestOptions,
      )
        .then(response => response.json())
        .then(result => {
          console.log(result);
          if (result.results.LoadingTrip !== null) {
            navigation.navigate('ShowLoading', {
              data: result.results.LoadingTrip,
              UserId: UserId,
            });
          } else {
            console.log('challan number not existed');
            Toast.show({
              type: ALERT_TYPE.DANGER,
              title: 'ERROR',
              textBody: 'Challan number not existed',
            });
          }
        })
        .catch(error => console.log('challan number error', error));
    }
  };
  const GetDetails = () => {
    if (ChallanNo.length === 0) {
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'ERROR',
        textBody: 'Enter Challan Number',
      });
    } else {
      setChallanNo('');
      const requestOptions = {
        method: 'GET',
        redirect: 'follow',
      };

      fetch(
        `http://avaneesh.tranzol.com//api/ApiLoadingTripDetails/GetLoading?lrno=${ChallanNo}`,
        requestOptions,
      )
        .then(response => response.json())
        .then(result => {
          console.log(result);
          if (result.results.LoadingTrip !== null) {
            navigation.navigate('UpdateLoading', {
              data: result.results.LoadingTrip,
              UserId: UserId,
            });
          } else {
            console.log('challan number not existed');
            Toast.show({
              type: ALERT_TYPE.DANGER,
              title: 'ERROR',
              textBody: 'Challan number not existed',
            });
          }
        })
        .catch(error => console.log('challan number error', error));
    }
  };
  return (
    <AlertNotificationRoot>
      <StatusBar
        // translucent
        backgroundColor="#0F4C75"
        barStyle="white-content"
      />
      {UserId === null ? (
        <View
          style={{
            marginTop: '100%',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <ActivityIndicator size="large" color="#0F4C75" />
          <Text
            style={{
              fontSize: 15,
              marginBottom: 8,
              color: '#0F4C75',
              fontFamily: 'PoppinsBold',
            }}>
            Loading
          </Text>
        </View>
      ) : (
        <ScrollView>
          <View style={styles.container}>
            <View
              style={{
                height: 200,
                width: '50%',
                alignItems: 'center',
                borderRadius: 10,
                shadowColor: 'black', // Set shadow color to blue
                shadowOffset: {width: 0, height: 2},
                shadowOpacity: 0.5,
                shadowRadius: 3,
                elevation: 10, // This is for Android
              }}>
              <Image
                source={require('../Assets/Images/FG-loading.png')}
                style={styles.image}
              />
            </View>

            <View
              style={[
                styles.inputContainer,
                {
                  borderWidth: hasBorder ? 0.9 : 0,
                  borderColor: hasBorder ? 'red' : 'transparent',
                },
              ]}>
              <Image
                style={styles.leftIcon}
                source={require('../Assets/Images//id-card.png')}
              />
              <TextInput
                placeholderTextColor={'black'}
                style={styles.input}
                placeholder="Enter Challan Number"
                value={ChallanNo}
                keyboardType="numeric"
                onChangeText={text => setChallanNo(text)}
              />
            </View>
            <TouchableOpacity
              style={[styles.button, {marginTop: 20}]}
              onPress={() => {
                navigation.navigate('RegisterLoading', {UserId: UserId});
              }}>
              <Text style={styles.buttonText}>Register Loading Details</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button]} onPress={HandleSubmit}>
              <Text style={styles.buttonText}>Show Loading Details</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={GetDetails}>
              <Text style={styles.buttonText}>Update Loading Details</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}
    </AlertNotificationRoot>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '55%',
    marginBottom: 20,
  },
  leftIcon: {
    position: 'absolute',
    left: 0,
    height: 25,
    width: 25,
    margin: 10,
    tintColor: 'black',
  },
  image: {
    height: 200,
    width: '100%',
    backgroundColor: '#0F4C75',
    borderRadius: 10,
  },
  inputContainer: {
    height: 55,
    width: 300,
    backgroundColor: '#D2F3FD',
    // backgroundColor:"black",
    flexDirection: 'row',
    paddingHorizontal: 15,
    borderRadius: 10,
    // borderWidth: 0.5,
    alignItems: 'center',
    marginTop: 30,
  },
  input: {
    paddingTop: 13,
    paddingLeft: 30,
    letterSpacing: 0.5,
    color: 'black',
    fontSize: 15,
    width: 250,
    fontFamily: 'PoppinsSemiBold',
  },
  leftIcon: {
    position: 'absolute',
    left: 0,
    height: 25,
    width: 25,
    margin: 10,
    tintColor: 'black',
  },
  button: {
    backgroundColor: '#0F4C75',
    borderRadius: 5,
    // marginTop: 30,
    // marginBottom: 20,
    marginVertical: 10,
    height: 50,
    width: 300,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  button1: {
    backgroundColor: '#0F4C75',
    borderRadius: 5,
    marginBottom: 20,
    height: 50,
    width: 300,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    // fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 0.5,
    fontFamily: 'PoppinsSemiBold',
  },
  linkText: {
    color: '#0F4C75',
    fontSize: 16,
    fontWeight: '500',
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  registerTextContainer: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  blackText: {
    color: 'black',
    fontSize: 14,
    fontFamily: 'PoppinsMedium',
  },
  blueText: {
    color: '#0F4C75',
    fontSize: 14,
    // fontWeight: '500',
    fontFamily: 'PoppinsBold',
  },
  toastContainer: {
    borderRadius: 5,
    position: 'absolute',
    bottom: '26%', // Center vertically
    left: '26%', // Center horizontally
    transform: [{translateX: -50}, {translateY: -50}], // Center both horizontally and vertically
  },
  toastText: {
    color: 'red',
    fontSize: 10,
    textAlign: 'center',
    fontFamily: 'PoppinsMedium',
    shadowColor: 'black', // Set shadow color to blue
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.5,
    shadowRadius: 3,
    elevation: 10, // This is for Android
  },
});

export default Loading;
