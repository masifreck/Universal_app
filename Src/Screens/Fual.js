import React, {PureComponent, useEffect, useId, useState} from 'react';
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
import {
  ALERT_TYPE,
  Dialog,
  AlertNotificationRoot,
  Toast,
} from 'react-native-alert-notification';
import Calander from '../Components/Calander';
import moment from 'moment';
import AsyncStorage from '@react-native-async-storage/async-storage';
const Fual = ({route}) => {
  const navigation = useNavigation();

  const [UserId, setUserId] = useState(null);

  useEffect(() => {
    const getLoginDetails = async () => {
      let Status = await AsyncStorage.getItem('UserId');

      setUserId(Status);
    };
    getLoginDetails();
  }, []);
  useEffect(() => {
    console.log(UserId);
  }, [UserId]);
  const [pumpName, setPumpName] = useState('');
  const [pumpNameSearch, setPumpNameSearch] = useState('');
  const [pumpNameData, setPumpNameData] = useState([]);

  const [date, setDate] = useState('');
  const [open, setOpen] = useState(false);

  const [FualType, setFualType] = useState('');
  const FualData = [
    {label: 'For Vehicle', value: 1},
    {label: 'For Site', value: 2},
  ];
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [vehicleNumberSearch, setVehicleNumberSearch] = useState('');
  const [vehicleNumberData, setVehicleNumberData] = useState([]);

  const [Branch, setBranch] = useState('');
  const [BranchSearch, setBranchSearch] = useState('');
  const [BranchData, setBranchData] = useState([]);

  const [OwnerId, setOwnerId] = useState('');
  const [OwnerName, setOwnerName] = useState('');

  const [SlipNumber, setSlipNumber] = useState('');

  const [Quantity, setQuantity] = useState('');
  const [FualRate, setFualRate] = useState('');

  const [Amount, setAmount] = useState('');
  const [Remarks, setRemarks] = useState('');

  const [hasBorder, sethasBorder] = useState(false);

  const requestOptions = {
    method: 'GET',
    redirect: 'follow',
  };
  useEffect(() => {
    const url = `http://avaneesh.tranzol.com/api/ApiMaster/Pumpname?pump=${pumpNameSearch}`;

    fetch(url, requestOptions)
      .then(response => response.json())
      .then(result => {
        const mappedData = result.results.dataList.map(item => ({
          value: item.Id,
          label: item.PumpName,
          FualRate: item.DieselRate,
        }));
        setPumpNameData(mappedData);
      })
      .catch(error => console.error(error));
  }, [pumpNameSearch]);

  useEffect(() => {
    const url = `http://avaneesh.tranzol.com/api/ApiMaster/Vehicle?vehicleno=${vehicleNumberSearch}`;

    fetch(url, requestOptions)
      .then(response => response.json())
      .then(result => {
        const mappedData = result.results.dataList.map(item => ({
          value: item.Id,
          label: item.VehicleNo,
          OwnerId: item.OwnerId,
          OwnerName: item.OwnerName,
        }));
        setVehicleNumberData(mappedData);
      })
      .catch(error => console.error(error));
  }, [vehicleNumberSearch]);

  useEffect(() => {
    const url = `http://avaneesh.tranzol.com/api/ApiMaster/Branch?branch=${BranchSearch}`;

    fetch(url, requestOptions)
      .then(response => response.json())
      .then(result => {
        const mappedData = result.results.dataList.map(item => ({
          value: item.Id,
          label: item.BranchName,
        }));
        setBranchData(mappedData);
        console.log(mappedData);
      })
      .catch(error => console.error('hehah', error));
  }, [BranchSearch]);

  const onSubmit = () => {
    if (
      pumpName.length !== 0 &&
      date.length !== 0 &&
      SlipNumber.length !== 0 &&
      Quantity.length !== 0 &&
      FualRate.length !== 0 &&
      FualType.length !== 0 &&
      Amount.length !== 0 &&
      Remarks.length !== 0
    ) {
      const myHeaders = new Headers();
      myHeaders.append('Content-Type', 'application/json');

      const raw = JSON.stringify({
        PumpId: parseInt(pumpName),
        FuelDate: moment(date).format('YYYY-MM-DD').toString(),
        SlipNo: SlipNumber.toString(),
        Quantity: parseFloat(Quantity).toFixed(2),
        FuelRate: parseFloat(FualRate).toFixed(2),
        // new====
        FuelType: parseInt(FualType),
        VehicleId: parseInt(vehicleNumber),
        OwnerId: parseInt(OwnerId),
        Branch: parseInt(Branch),
        // =====
        Amount: parseInt(Amount),
        Remarks: Remarks,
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
        'http://avaneesh.tranzol.com/api/ApiFuelData/AppFuelEntry',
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
                navigation.navigate('Dashboard');
              },
            });
          } else if (
            result.results.ErrorMsg.includes(
              "Cannot insert duplicate key in object 'dbo.tbl_LoadingTrip'",
            )
          ) {
            Dialog.show({
              type: ALERT_TYPE.INFO,
              title: 'Challan Existed',
              textBody: 'Duplicate Challan Number',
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
        })
        .catch(error => {
          console.error(error);
          Dialog.show({
            type: ALERT_TYPE.INFO,
            title: 'Error',
            textBody: 'Something Went Wrong',
            button: 'close',
          });
        });
    } else {
      sethasBorder(true);
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'ERROR',
        textBody: 'Fill Mandatory Data',
      });
    }
  };
  useEffect(() => {
    console.log(FualRate);
    console.log(pumpNameData);
  }, [FualRate, pumpNameData]);

  useEffect(() => {
    const parsedHsdQty = parseFloat(FualRate);
    const parsedHsdRate = parseFloat(Quantity);

    // Check if parsed values are valid numbers
    if (!isNaN(parsedHsdQty) && !isNaN(parsedHsdRate)) {
      const add = parsedHsdQty * parsedHsdRate;
      setAmount(add.toFixed(3).toString());
    }
  }, [Quantity]);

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

            <CustomDropdown
              labelText="Pump Name"
              dropData={pumpNameData}
              placeholdername="Select Pump Name"
              value={pumpName}
              hasBorder={hasBorder}
              isMandatory={true}
              onChange={item => {
                setPumpNameSearch(pumpNameSearch);
                setPumpName(item.value); // Update the state when the value changes
                setFualRate(item.FualRate ? item.FualRate.toString() : '0');
              }}
              onChangeText={t => setPumpNameSearch(t)}
            />
            <Calander
              isEvalidate={false}
              labelname={'Fuel Date'}
              date={date}
              open={open}
              hasBorder={hasBorder}
              isMandatory={true}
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

            <CustomDropdown
              labelText="Fuel Type"
              dropData={FualData}
              placeholdername="Select Fual Type"
              value={FualType}
              hasBorder={hasBorder}
              isMandatory={true}
              onChange={item => {
                setFualType(item.value); // Update the state when the value changes
              }}
            />
            {FualType === 1 && (
              <>
                <CustomDropdown
                  labelText="Vehicle"
                  placeholdername={'Select Vehicle'}
                  dropData={vehicleNumberData}
                  isMandatory={true}
                  hasBorder={hasBorder}
                  value={vehicleNumber}
                  onChange={item => {
                    setVehicleNumberSearch(vehicleNumberSearch);
                    setVehicleNumber(item.value); // Update the state when the value changes
                    setOwnerName(item.OwnerName);
                    setOwnerId(item.OwnerId);
                  }}
                  onChangeText={t => setVehicleNumberSearch(t)}
                />
                <CustomInput
                  labelText="Owner Name"
                  iseditable={false}
                  value={OwnerName}
                />
              </>
            )}
            {FualType === 2 && (
              <CustomDropdown
                labelText="Branch"
                dropData={BranchData}
                placeholdername="Select Branch"
                value={Branch}
                hasBorder={hasBorder}
                isMandatory={true}
                onChange={item => {
                  setBranchSearch(BranchSearch);
                  setBranch(item.value); // Update the state when the value changes
                }}
                onChangeText={t => setBranchSearch(t)}
              />
            )}

            <CustomInput
              labelText="Slip Number"
              placeholdername="Enter Slip Number"
              isMandatory={true}
              hasBorder={hasBorder}
              value={SlipNumber}
              onChangeText={t => setSlipNumber(t)}
            />

            <CustomInput
              labelText="Quantity"
              placeholdername="0.00"
              isMandatory={true}
              value={Quantity}
              hasBorder={hasBorder}
              iseditable={true}
              keyboardTypename="numeric"
              onBlur={() => {
                Quantity.length === 0
                  ? setQuantity('0.00')
                  : setQuantity(parseFloat(Quantity).toFixed(2).toString());
              }}
              onChangeText={t => {
                setQuantity(t);
              }}
            />

            <CustomInput
              labelText="Fuel Rate"
              placeholdername="0.00"
              isMandatory={true}
              hasBorder={hasBorder}
              value={FualRate}
              iseditable={false}
            />
            <CustomInput
              labelText="Amount"
              placeholdername="0.00"
              isMandatory={true}
              hasBorder={hasBorder}
              value={Amount}
              keyboardTypename="numeric"
              onBlur={() => {
                Amount.length === 0
                  ? setAmount('0.00')
                  : setAmount(parseFloat(Amount).toFixed(2).toString());
              }}
              onChangeText={t => {
                setAmount(t);
              }}
            />

            <CustomInput
              labelText="Remarks"
              placeholdername="Enter Remarks"
              value={Remarks}
              hasBorder={hasBorder}
              isend={true}
              isMandatory={true}
              onChangeText={t => setRemarks(t)}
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
            backgroundColor: 'white',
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
    // borderRadius: 15,
    // borderTopEndRadius:15,
    borderTopRightRadius: 15,
    borderTopLeftRadius: 15,
  },
  MandatoryText: {
    alignItems: 'flex-start',
    padding: 5,
    // marginTop: '5%',
    marginLeft: '5%',
    marginTop: '5%',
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
    backgroundColor: '#0F4C75',
    padding: 10,
    borderRadius: 5,
  },
  text: {
    color: '#ffffff',
    fontSize: 18,
    fontFamily: 'PoppinsBold',
  },
});

export default Fual;
