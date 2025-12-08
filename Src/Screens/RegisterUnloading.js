import React, {useEffect, useId, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  TextInput,
  Image,
  Button,
  FlatList,
  ActivityIndicator,
  StatusBar,
} from 'react-native';

import {useNavigation} from '@react-navigation/native';
import CustomInput from '../Components/CustomInput';
import CustomDropdown from '../Components/CustomDropdown';
import DatePicker from 'react-native-date-picker';
import {
  ALERT_TYPE,
  Dialog,
  AlertNotificationRoot,
  Toast,
} from 'react-native-alert-notification';
import Calander from '../Components/Calander';
import {SelectCountry} from 'react-native-element-dropdown';
import moment from 'moment';
import Unloading from './Unloading';

const RegisterUnloading = ({route}) => {
  const navigation = useNavigation();
  const [hasBorder, sethasBorder] = useState(false);
  const {UserId, data, ChallanNo} = route.params;
  const [TokenNo, setTokenNo] = useState('');
  const [UnLoadWt, setUnLoadWt] = useState(null);

  const [Shortage, setShortage] = useState('0.00');

  const [date, setDate] = useState('');
  const [open, setOpen] = useState(false);
console.log('userId',UserId)
console.log('loadingId',data.LoadingId)
  useEffect(() => {
    const parsedHsdQty = parseFloat(data.NetWt);
    const parsedHsdRate = parseFloat(UnLoadWt);

    // Check if parsed values are valid numbers
    if (!isNaN(parsedHsdQty) && !isNaN(parsedHsdRate)) {
      const add = parsedHsdQty - parsedHsdRate;
      setShortage(add.toFixed(3).toString());
    }
    console.log(data.NetWt, UnLoadWt);
  }, [UnLoadWt]);

  const onSubmit = () => {
    if (date.length !== 0 && UnLoadWt !== null) {
      const myHeaders = new Headers();
      myHeaders.append('Content-Type', 'application/json');
      console.log("Load date is here ",data.LoadDate);

      const raw = JSON.stringify({
        LoadingId: parseInt(data.LoadingId),

        LoadDate: moment(data.LoadDate).format('YYYY-MM-DD').toString(),

        NetWt: parseFloat(data.NetWt).toFixed(3),

        UnloadDate: moment(date).format('YYYY-MM-DD').toString(),

        UnloadWt: parseFloat(UnLoadWt).toFixed(3),
        Shortage: parseFloat(Shortage).toFixed(3),
        TokenNo: TokenNo,

        InsertUserId: parseInt(UserId),
      });

      console.log(raw);

      const requestOptions = {
        method: 'POST',
        headers: myHeaders,
        body: raw,
        redirect: 'follow',
      };

      fetch(
        'http://avaneesh.tranzol.com/api/ApiUnloadingChallan/CreateUnload',
        requestOptions,
      )
        .then(response => response.json())
        .then(result => {
          console.log(result);
          if (result.results.ErrorMsg === '') {
            Dialog.show({
              type: ALERT_TYPE.SUCCESS,
              title: 'Success',
              textBody: 'Submitted',
              button: 'close',
              onHide: () => {
                navigation.navigate('Unloading');
              },
            });
          } else if (
            result.results.ErrorMsg.includes(
              'Cannot insert duplicate key in object',
            )
          ) {
            Dialog.show({
              type: ALERT_TYPE.INFO,
              title: 'Challan Existed',
              textBody: 'Duplicate Challan Number',
              button: 'close',
            });
          } else if (
            result.results.ErrorMsg.includes('Unload date is not currect')
          ) {
            Dialog.show({
              type: ALERT_TYPE.INFO,
              title: 'Check Date',
              textBody: 'Check Unload Date',
              button: 'close',
            });
          } else {
            Dialog.show({
              type: ALERT_TYPE.INFO,
              title: 'Error',
              textBody: 'Something Went Wrong',
              button: 'close',
            });
          }
          console.log(result);
        })
        .catch(error => {
          const words = error.split(' ');
          if (words.length > 5) {
            Dialog.show({
              type: ALERT_TYPE.INFO,
              title: 'Error',
              textBody: words.slice(0, 5).join(' ') + '...',
              button: 'close',
            });
          } else {
            Dialog.show({
              type: ALERT_TYPE.INFO,
              title: 'Error',
              textBody: error,
              button: 'close',
            });
          }
          console.error(error);
        });
    } else {
      sethasBorder(true);
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'ERROR',
        textBody: 'Fill The Mandatory Fields',
      });
    }
  };

  return (
    <AlertNotificationRoot>
      <StatusBar
        translucent
        backgroundColor="#0F4C75"
        barStyle="dark-content"
      />
      <ScrollView
        style={{
          backgroundColor: '#0F4C75',
          paddingTop: StatusBar.currentHeight,
        }}>
        <View style={styles.container}>
          <Text
            style={{
              fontSize: 30,
              // marginBottom: 8,
              marginTop: '2%',
              color: 'white',
              fontFamily: 'PoppinsBold',
            }}>
            Enter Details
          </Text>
          <View style={styles.levelContainer}>
            <Text style={styles.MandatoryText}>
              Mandatory Fields<Text style={{color: 'red'}}>*</Text>
            </Text>
            <CustomInput
              labelText="Challan No / LR No / DO No"
              value={data.LRNo}
              iseditable={false}
            />
            <CustomInput
              labelText="Source"
              value={data.Source}
              iseditable={false}
            />
            <CustomInput
              labelText="Destination"
              value={data.Destination}
              iseditable={false}
            />
            <CustomInput
              labelText="Vehicle No"
              value={data.VehicleNo}
              iseditable={false}
            />
            <CustomInput
              labelText="Material"
              value={data.Material}
              iseditable={false}
            />
            <CustomInput
              labelText="Net Wt"
              value={data.NetWt.toString()}
              iseditable={false}
            />
            <CustomInput
              labelText="Load Date"
              value={moment(data.LoadDate).format('DD/MM/YYYY')}
              iseditable={false}
            />
            <CustomInput
              labelText="Token No"
              placeholdername="Enter Token No"
              value={TokenNo}
              onChangeText={t => {
                setTokenNo(t);
              }}
            />
            <CustomInput
              labelText="Unload WT"
              placeholdername="Enter Unload WT"
              value={UnLoadWt}
              onBlur={() => {
                if (UnLoadWt !== null) {
                  setUnLoadWt(parseFloat(UnLoadWt).toFixed(3).toString());
                  if (UnLoadWt.length === 0) setUnLoadWt('0.000');
                }
              }}
              onChangeText={t => setUnLoadWt(t)}
              keyboardTypename="numeric"
              isMandatory={true}
              hasBorder={hasBorder}
            />

            <Calander
              isEvalidate={false}
              labelname={'Unload Date'}
              isMandatory={true}
              hasBorder={hasBorder}
              date={date}
              open={open}
              valueDate={
                date ? date.toLocaleDateString('en-GB').toString() : ''
              }
              onConfirm={date => {
                setOpen(false);
                setDate(date);
              }}
              onCancel={() => {
                setOpen(false);
              }}
              onPress={() => setOpen(true)}
            />

            <CustomInput
              labelText="Shortage"
              placeholdername="Enter Shortage"
              value={Shortage}
              isend={true}
              iseditable={false}
            />
          </View>
        </View>

        <View
          style={{
            width: '100%',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-evenly',
            marginBottom: '3%',
          }}>
          <TouchableOpacity style={styles.button} onPress={onSubmit}>
            <Text style={styles.text}>Submit</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </AlertNotificationRoot>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    flexDirection: 'column',
  },
  levelContainer: {
    backgroundColor: 'white',
    width: '100%',
    marginTop: '10%',
    borderRadius: 15,
    // borderTopRightRadius:15,
    // borderTopLeftRadius:15
  },
  MandatoryText: {
    alignItems: 'flex-start',
    padding: 5,
    marginTop: '5%',
    marginLeft: '5%',
    color: 'black',
    fontSize: 10,
    fontFamily: 'PoppinsRegular',
  },
  button: {
    marginTop: 20,
    marginBottom: 50,
    height: 50,
    width: '40%',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 5,
  },
  text: {
    color: '#0F4C75',
    fontSize: 18,
    fontFamily: 'PoppinsBold',
  },
});

export default RegisterUnloading;
