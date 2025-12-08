// NetworkError.js
import React, {useState, useEffect, useCallback} from 'react';
import NetInfo from '@react-native-community/netinfo';
import {View, Text, StyleSheet, Image, BackHandler} from 'react-native';

import {useFocusEffect} from '@react-navigation/native';
const isFine = true;
const NetworkError = () => {
  const [isConnected, setIsConnected] = useState(true);
  const [isReachable, setisReachable] = useState(true);

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => !isConnected;

      BackHandler.addEventListener('hardwareBackPress', onBackPress);

      return () =>
        BackHandler.removeEventListener('hardwareBackPress', onBackPress);
    }, [isConnected]),
  );

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected);
      setisReachable(state.isInternetReachable);
    });

    // Cleanup the event listener on unmount
    return () => unsubscribe();
  }, []);

  return isConnected
    ? !isReachable && (
        <View style={styles.networkStatusContainer}>
          <Image
            style={{height: 100, width: 100, marginRight: 5}}
            source={require('../Assets/Images/no-internet.png')}
          />
          <Text
            style={{
              fontFamily: 'PoppinsMedium',
              color: 'black',
              fontSize: isFine ? 13 : 15,
            }}>
            Connect To Stable Network
          </Text>
        </View>
      )
    : !isConnected && (
        <View style={styles.networkStatusContainer}>
          <Image
            style={{height: 100, width: 100, marginRight: 5}}
            source={require('../Assets/Images/no-internet.png')}
          />
          <Text
            style={{
              fontFamily: 'PoppinsMedium',
              color: 'black',
              fontSize: isFine ? 13 : 15,
            }}>
            Offline
          </Text>
        </View>
      );
};

const styles = StyleSheet.create({
  networkStatusContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  networkStatusText: {
    color: 'white',
    textAlign: 'center',
  },
});

export default NetworkError;
