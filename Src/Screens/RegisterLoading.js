import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
  Alert,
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

const RegisterLoading = ({route}) => {
  const navigation = useNavigation();
  const {UserId} = route.params;
  const now = new Date();
  const [date, setDate] = useState('');
  const [open, setOpen] = useState(false);
  const [challanno, setChallanno] = useState('');
  const [netwt, setNetwt] = useState('');
  const [SectorId, setSectorId] = useState('');

  // useEffect(() => {
  //   if (hsdRate.length === 0) setHsdRate('0.00');
  //   if (hsdQty.length === 0) setHsdQty('0.00');
  //   if (hsd.length === 0) setHsd('0.00');
  //   if (netwt.length === 0) setNetwt('0.00');
  //   if (cashAdvance.length === 0) setCashAdvance('0.00');
  //   if (tolltax.length === 0) setTolltax('0.00');
  //   if (adBlue.length === 0) setAdBlue('0.00');
  //   if (expanses.length === 0) setExpanses('0.00');
  // }, [hsdRate, hsdQty, hsd, netwt, cashAdvance, tolltax, adBlue, expanses]);
  // ====================
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [vehicleNumberSearch, setVehicleNumberSearch] = useState('');
  const [vehicleNumberData, setVehicleNumberData] = useState([]);

  const [clientName, setClientName] = useState('');
  const [clientNameSearch, setClientNameSearch] = useState('');
  const [clientNameData, setClientNameData] = useState([]);
  const [clienId,setClientId]=useState('')

  const [destination, setDestination] = useState('');
  const [destinationSearch, setDestinationSearch] = useState('');
  const [destinationData, setDestinationData] = useState([]);

  const [source, setSource] = useState('');
  const [sourceSearch, setSourceSearch] = useState('');
  const [sourceData, setSourceData] = useState([]);

  const [materialName, setMaterialName] = useState('');
  const [materialNameSearch, setMaterialNameSearch] = useState('');
  const [materialNameData, setMaterialNameData] = useState([]);
  const [materialId,setMaterialId]=useState('')

  const [pumpName, setPumpName] = useState('');
  const [pumpNameSearch, setPumpNameSearch] = useState('');
  const [pumpNameData, setPumpNameData] = useState([]);

  const[DoNumber,setDoNumber]=useState('');
  const[DoNumberSearch,setDoNumberSearch]=useState('');
  const[DoNumberData,setDoNumberData]=useState([]);

  const [WorkOrder, setWorkOrder] = useState('');
  const [WorkOrderSearch, setWorkOrderSearch] = useState('');
  const [WorkOrderData, setWorkOrderData] = useState([]);

  const [OwnerId, setOwnerId] = useState('');
  const [OwnerName, setOwnerName] = useState('');
  const [workorderid,setWorkOrderid]=useState('')
  const [DestinationId,setDestinationId]=useState('')
  const [SourceId,setSourceId]=useState('')
  const [TotalQty,setTotalQty]=useState('');
  const [ProgressiveQty,setProgressiveQty]=useState('');
  const [TotalNetWt,setTotalNetWt]=useState('');
  const [BalanceQty,setBalanceQty]=useState('');

  const requestOptions = {
    method: 'GET',
    redirect: 'follow',
  };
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
    // Fetching client data
    fetch(
      `http://avaneesh.tranzol.com/api/ApiMaster/Client?name=${clientNameSearch}`,
      requestOptions,
    )
      .then(response => response.json())
      .then(result => {
        const mappedClientData = result.results.dataList.map(item => ({
          value: item.Id,
          label: item.ClientName,
          
        }));
        console.log('api client name',mappedClientData)
        setClientNameData(mappedClientData);
      })
      .catch(error => console.error(error));
  }, [clientNameSearch]);
  // Fetching destination data

  

  useEffect(() => {
    console.log(DoNumberSearch);
    // Extract the last four digits of DoNumberSearch
    const lastFourDigits = DoNumberSearch.slice(-4);
  
    // Fetching load type data
    fetch(
      `http://avaneesh.tranzol.com/api/ApiMaster/DoNumber?donumber=${lastFourDigits}`,
      requestOptions,
    )
      .then(response => response.json())
      .then(result => {
        console.log('Do Api suggestions', result.results.dataList[0]);
        const mappedWorkOrderData = result.results.dataList.map(item => ({
          value: item.DoNumber.match(/\d+/)[0],
          label: item.DoNumber,
        }));
        setDoNumberData(mappedWorkOrderData);
      })
      .catch(error => console.error(error));
  }, [DoNumberSearch]);
  

  
  useEffect(() => {
    console.log('DoNofromApi', DoNumber);
  
    fetch(`http://avaneesh.tranzol.com/api/ApiMaster/DoNumber?donumber=${DoNumber}`, requestOptions)
      .then(response => response.json())
      .then(result => {
        
  
        const dataList = result.results.dataList;
        console.log('DoFinalResult', dataList);
  
        if (Array.isArray(dataList) && dataList.length > 0) {
          const data = dataList[0]; // Assuming you want the first item in the array
          console.log('data', data);
          console.log('Destination:',data.Destination) 
          if (data) {
            if (data.SectorId !== undefined) {
              setSectorId(data.SectorId);
            } else {
              console.log('SectorId is undefined');
            }
           if (data.Destination !== undefined) {
              setDestination(data.Destination);
              console.log('Destination',data.Destination)
            } else {
              console.log('Destination is undefined');
            }
  
           
  
            if (data.Client !== undefined) {
              setClientName(data.Client);
            } else {
              console.log('Client is undefined');
            }
  
            if (data.Material !== undefined) {
              setMaterialName(data.Material);
            } else {
              console.log('Material is undefined');
            }
  
            if (data.DestinationId !== undefined) {
              //setDestination(data.DestinationId);
              setDestinationId(data.DestinationId)
            
            } else {
              console.log('DestinationId is undefined');
            }
  
            if (data.ClientId !== undefined) {
              setClientId(data.ClientId);
            } else {
              console.log('ClientId is undefined');
            }
  
            if (data.MaterialId !== undefined) {
              setMaterialId(data.MaterialId);
            } else {
              console.log('MaterialId is undefined');
            }
  
            if (data.SourceId !== undefined) {
              setSourceId(data.SourceId);
            } else {
              console.log('SourceId is undefined');
            }
            if (data.Source !== undefined) {
              setSource(data.Source);
            } else {
              console.log('SourceId is undefined');
            }
  
            if (data.WorkOrderNo !== undefined) {
              setWorkOrder(data.WorkOrderNo);
            } else {
              console.log('WorkOrderNo is undefined');
            }
  
            if (data.WorkOrderId !== undefined) {
              setWorkOrderid(data.WorkOrderId);
            } else {
              console.log('WorkOrderId is undefined');
            }
          } else {
            console.log('data is null in dataList');
          }
        } else {
          console.log('dataList is empty or not an array');
        }
      })
      .catch(error => console.error('Fetch error:', error));
  }, [DoNumber]);

  const [hasBorder, sethasBorder] = useState(false);
  const [dataIsFine, setdataIsFine] = useState(false);

  useEffect(() => {
    if (
      challanno === '' ||
      date === '' ||
      vehicleNumber === '' ||
      clientName.length === '' ||
      destination.length === '' ||
      source.length === '' ||
      materialName.length === '' ||
      WorkOrder.length === '' ||
      netwt.length === ''
    ) {
      setdataIsFine(false);
    } else {
      setdataIsFine(true);
    }
  }, [challanno, date]);
  const onSubmit = () => {
    if (dataIsFine) {
      sethasBorder(false);
      const myHeaders = new Headers();
      myHeaders.append('Content-Type', 'application/json');

      const raw = JSON.stringify({
        LrNo: challanno.toString(),
        WorkOrderId: parseInt(workorderid),
        SectorId: parseInt(SectorId),
        ClientId: parseInt(clienId),
        SourceId: parseInt(SourceId),
        DestinationId: parseInt(DestinationId),
        MaterialId: parseInt(materialId),
        LoadDate: moment(date).format('YYYY-MM-DD').toString(),
        VehicleId: parseInt(vehicleNumber),
        NetWt: parseFloat(netwt).toFixed(2),
        OwnerId: parseInt(OwnerId),
        InsertUserId: parseInt(UserId),
      });
      //console.log(raw);

      const requestOptions = {
        method: 'POST',
        headers: myHeaders,
        body: raw,
        redirect: 'follow',
      };

      fetch(
        'http://avaneesh.tranzol.com/api/ApiMaster/AppLoadingTripEntry',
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
                navigation.navigate('Loading');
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
          } else if (
            result.results.ErrorMsg.includes(
              "Please check DO Quantity.",
            )
          ) {
            Dialog.show({
              type: ALERT_TYPE.INFO,
              title: 'Please check DO Quantity',
              textBody: 'Please check DO Quantity',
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
        textBody: 'Fill Mandatory Fields',
      });
    }


  };
  const fetchDoQuantity = async (SectorId) => {
    try {
      const apiUrl = `http://avaneesh.tranzol.com/api/ApiMaster/GetDoQuantity?doId=${SectorId}`;

      const response = await fetch(apiUrl);
      if (!response.ok) {
        console.error('Failed to fetch data, status:', response.status);
        return;
      }

      const data = await response.json();
      if (data && data.result) {
        const { TotalQty, ProgressiveQty, TotalNetWt, BalanceQty } = data.result;
        setTotalQty(TotalQty?.toString() || '');
        setProgressiveQty(ProgressiveQty?.toString() || '');
        setTotalNetWt(TotalNetWt?.toString() || '');
        setBalanceQty(BalanceQty?.toString() || '');

        console.log('Data successfully fetched and set:', data.result);
      } else {
        console.warn('No data available for the given SectorId.');
        setTotalQty('');
        setProgressiveQty('');
        setTotalNetWt('');
        setBalanceQty('');
       Alert.alert('No Do Quantity data available','for the given Do Number/SectorId. Please try another ID.');
      }
    } catch (error) {
      console.error('Error fetching DO Quantity:', error.message);
    }
  };

  useEffect(() => {
    if (SectorId) {
      console.log('SectorId available, fetching data...');
      fetchDoQuantity(SectorId);
    } else {
      console.log('SectorId is not available.');
    }
  }, [SectorId]); 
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
            <Calander
              isEvalidate={false}
              labelname={'Load Date'}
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
              labelText="Vehicle Number"
              dropData={vehicleNumberData}
              placeholdername="Select Vehicle Number"
              value={vehicleNumber}
              isMandatory={true}
              hasBorder={hasBorder}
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
            <CustomInput
              labelText="Challan No / LR No "
              placeholdername="Enter Number"
              isMandatory={true}
              hasBorder={hasBorder}
              value={challanno}
              onChangeText={t => setChallanno(t)}
            />
            <CustomDropdown
              labelText="Do Number"
              placeholdername={'Select Do Number'}
              dropData={DoNumberData}
              isMandatory={true}
              value={DoNumber}
              hasBorder={hasBorder}
              onChange={item => {
                setDoNumberSearch(DoNumberSearch);
                setDoNumber(item.value);
                console.log('donumberfromdrop',item.value)
                // Update the state when the value changes
              }}
              onChangeText={t => setDoNumberSearch(t)}
            />

<CustomInput
              labelText="Total Qty"
              iseditable={false}
              value={TotalQty}
            />
            <CustomInput
              labelText="Progressive Qty"
              iseditable={false}
              value={ProgressiveQty}
            />
            <CustomInput
              labelText="Total Net Wt"
              iseditable={false}
              value={TotalNetWt}
            />
            <CustomInput
              labelText="Balance Qty"
              iseditable={false}
              value={BalanceQty}
            />
 <CustomInput
              labelText="Work Order"
              iseditable={false}
              value={WorkOrder}
            />
           
            {/*<CustomDropdown
              labelText="Work Order"
              placeholdername={'Select Work Order'}
              dropData={WorkOrderData}
              isMandatory={true}
              value={WorkOrder}
              hasBorder={hasBorder}
              onChange={item => {
                setWorkOrderSearch(WorkOrderSearch);
                setWorkOrder(item.value); // Update the state when the value changes
              }}
              onChangeText={t => setWorkOrderSearch(t)}
            />*/}
             <CustomInput
              labelText="Client Name"
              iseditable={false}
              value={clientName}
            />
           {/* <CustomDropdown
              labelText="Client Name"
              dropData={clientNameData}
              placeholdername={'Select Client Name'}
              value={clientName}
              hasBorder={hasBorder}
              onChange={item => {
                setClientNameSearch(clientNameSearch);
                setClientName(item.value); // Update the state when the value changes
              }}
              onChangeText={t => setClientNameSearch(t)}
            />*/}
<CustomInput
              labelText="Source"
              iseditable={false}
              value={source}
            />
            <CustomInput
              labelText="Destination"
              iseditable={false}
              value={destination}
            />
            {/*<CustomDropdown
              labelText="Source"
              dropData={sourceData}
              placeholdername={'Select Source'}
              value={source}
              hasBorder={hasBorder}
              onChange={item => {
                setSourceSearch(clientNameSearch);
                setSource(item.value); // Update the state when the value changes
              }}
              onChangeText={t => setSourceSearch(t)}
            />*/}
 {console.log('DestinationIdfromui',DestinationId)}
 {console.log('DestinationSearchIdfromui',destinationSearch)}
 <CustomInput
              labelText="Material Name"
              iseditable={false}
              value={materialName}
            />
{/* <CustomDropdown
              labelText="Destination"
              dropData={destinationData}
              placeholdername={'Select Destination'}
              value={destination}
              hasBorder={hasBorder}
              onChange={item => {
                setDestinationSearch(destinationSearch);
                setDestination(item.value); // Update the state when the value changes
              }}
              onChangeText={t => setDestinationSearch(t)}
            />

            <CustomDropdown
              labelText="Material Name"
              dropData={materialNameData}
              placeholdername={'Select Material'}
              value={materialName}
              hasBorder={hasBorder}
              onChange={item => {
                setMaterialNameSearch(materialNameSearch);
                setMaterialName(item.value); // Update the state when the value changes
              }}
              onChangeText={t => setMaterialNameSearch(t)}
            />*/}

            {/* <CustomDropdown
              labelText="Load Type"
              dropData={WorkOrderData}
              placeholdername={'Select Load Type'}
              isMandatory={false}
              value={WorkOrder}
              onChange={item => {
                setWorkOrderSearch(WorkOrderSearch);
                setWorkOrder(item.value); // Update the state when the value changes
              }}
            /> */}

            <CustomInput
              labelText="Net WT"
              placeholdername="0.00"
              isMandatory={true}
              value={netwt}
              hasBorder={hasBorder}
              keyboardTypename="numeric"
              stringlength={6}
              onBlur={() => {
                if (netwt !== '') {
                  setNetwt(parseFloat(netwt).toFixed(3).toString());
                  if (netwt.length === 0) setNetwt('0.00');
                }
              }}
              onChangeText={t => {
                let parsedNetwt = parseFloat(t);
                if (parsedNetwt > 99.999) {
                  setNetwt('99.999');
                } else {
                  setNetwt(t);
                }
              }}
            />
            {/* <CustomInput
              labelText="Cash Advance"
              placeholdername="0.00"
              isMandatory={true}
              value={cashAdvance}
              keyboardTypename="numeric"
              onBlur={() => {
                setCashAdvance(parseFloat(cashAdvance).toFixed(2).toString());
                if (cashAdvance.length === 0) setCashAdvance('0.00');
              }}
              onChangeText={t => setCashAdvance(t)}
            /> */}
            {/* <CustomDropdown
              labelText="Pump Name"
              dropData={pumpNameData}
              placeholdername={'Select Pump Name'}
              value={pumpName}
              isMandatory={false}
              onChange={item => {
                setPumpNameSearch(pumpNameSearch);
                setPumpName(item.value); // Update the state when the value changes
              }}
            /> */}
            {/* Sector ID================= */}
            {/* <CustomInput
              labelText="HSD QTY(L)"
              placeholdername="0.00"
              value={hsdQty}
              keyboardTypename="numeric"
              onBlur={() => {
                setHsdQty(parseFloat(hsdQty).toFixed(2).toString());
                if (hsdQty.length === 0) setHsdQty(0);
              }}
              onChangeText={t => setHsdQty(t)}
            />
            <CustomInput
              labelText="HSD Rate"
              placeholdername="0.00"
              value={hsdRate}
              keyboardTypename="numeric"
              onBlur={() => {
                setHsdRate(parseFloat(hsdRate).toFixed(2).toString());
                if (hsdRate.length === 0) setHsdRate(0);
              }}
              onChangeText={t => setHsdRate(t)}
            />
            <CustomInput
              labelText="HSD Amount"
              placeholdername="0.00"
              value={hsd}
              iseditable={false}
              keyboardTypename="numeric"
              onBlur={() => {
                setHsd(parseFloat(hsd).toFixed(2).toString());
                if (hsd.length === 0) setHsd(0);
              }}
              onChangeText={t => setHsd(t)}
            />

            <CustomInput
              labelText="Toll Tax"
              placeholdername="Enter Toll Tax"
              value={tolltax}
              keyboardTypename={'numeric'}
              onBlur={() => {
                setTolltax(parseFloat(tolltax).toFixed(2).toString());
                if (tolltax.length === 0) setTolltax(0);
              }}
              onChangeText={t => setTolltax(t)}
            />

            <CustomInput
              labelText="Other Expenses"
              placeholdername="Enter Other Expenses"
              value={expanses}
              keyboardTypename="numeric"
              onBlur={() => {
                setExpanses(parseFloat(expanses).toFixed(2).toString());
                if (expanses.length === 0) setExpanses(0);
              }}
              onChangeText={t => setExpanses(t)}
            /> */}
            {/* <CustomInput
              labelText="AD Blue"
              placeholdername="Enter AD Blue"
              value={adBlue}
              keyboardTypename='numeric'
              onBlur={() => {
                setAdBlue(parseFloat(adBlue).toFixed(2).toString());
                if (adBlue.length === 0) setAdBlue(0);
              }}
              onChangeText={t => setAdBlue(t)}
            /> */}
            {/* <CustomInput
              labelText="Remarks"
              placeholdername="Enter Remarks"
              value={remarks}
              isend={true}
              onChangeText={t => setRemarks(t)}
            /> */}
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

export default RegisterLoading;
