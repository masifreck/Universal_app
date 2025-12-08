import {View, Text, Image, StyleSheet, FlatList} from 'react-native';
import React, {useState, useEffect} from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
const ShowUnloading = ({route}) => {
  const {UserId, data} = route.params;
  const data1 = [
    {label: 'LoadingId', value: data.LoadingId},
    {label:"LRNo" , value:data.LRNo},
    {label: 'Source', value: data.Source},
    {label: 'Destination', value: data.Destination},
    {label: 'Material', value: data.Material},
    {label: 'CustomerName', value: data.CustomerName},
    {label: 'VehicleNo', value: data.VehicleNo},
    {label: 'NetWt', value: data.NetWt},
    {label: 'LoadDate', value: data.LoadDate},
  ];


  const renderItem = ({item}) => (
    <View style={styles.row}>
      <Text style={styles.label}>{item.label}</Text>
      <Text style={styles.value}>{item.value}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text
        style={{
          fontSize: 24,
          color: '#3282B8',
          fontFamily: 'PoppinsBold',
          // letterSpacing: 2,
          textAlign: 'center',
          // width: '80%',
        }}>
        Unloading Details
      </Text>
      <FlatList
        data={data1}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        // ListHeaderComponent={
        //   <View style={styles.header}>
        //     <View>
        //       <Image
        //         style={styles.img}
        //         source={require('../assets/driver.png')}
        //       />
        //     </View>
        //   </View>
        // }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'gray',
  },
  img: {
    height: 100,
    width: 100,
    borderRadius: 50,
    marginHorizontal: 10,
    borderColor: 'gray',
    borderWidth: 1,
  },
  blackList: {
    height: 28,
    width: 28,
    position: 'absolute',
    right: 0,
    bottom: 0,
  },
  driverInfo: {
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  nameTxt: {
    fontSize: 28,
    fontWeight: '700',
    color: 'black',
    padding: 6,
  },
  emailTxt: {
    fontSize: 18,
    fontWeight: '400',
    color: 'black',
    padding: 6,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'gray',
  },
  label: {
    fontWeight: '900',
    fontSize: 17,
    color: 'black',
    flex: 1,
  },
  value: {
    fontWeight: '500',
    fontSize: 17,
    marginLeft: 5,
    color: '#363432',
    flex: 1,
  },
});

export default ShowUnloading;
