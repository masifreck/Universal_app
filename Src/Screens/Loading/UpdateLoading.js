import { View, Text,StatusBar,Alert, ScrollView, Image, TouchableOpacity ,StyleSheet, ActivityIndicator
} from 'react-native'
import React, {useEffect, useState} from 'react'
import CustomInput from '../../Components/CustomInput';
import CustomDropdown from '../../Components/CustomDropdown';
import Calander from '../../Components/Calander';
import moment from 'moment';
import { useNavigation } from '@react-navigation/native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { baseColor1, baseURL } from '../../Components/constant';
const UpdateLoading = ({route}) => {
  const {loadingData} = route.params;
  //console.log('🚀 LOADING DATA RECEIVED =>', loadingData);
    const navigation = useNavigation();
    const [Id, setID] = useState(loadingData.Id);
    const [SectorId, setSectorId] = useState(loadingData.SectorId ? loadingData.SectorId : null );
    const [sectorsData, setSectorsData] = useState([]);
    const [sectorSearch, setSectorSearch] = useState('');
    const [SectorDoNumber, setSectorDoNumber] = useState(loadingData.SectorDoNumber ? loadingData.SectorDoNumber : '' );

    const [WorkOrderId, setWorkOrderId] = useState(loadingData.OrderId ? loadingData.OrderId : null );
    const [workOrderName, setworkOrderName] = useState(loadingData.OrderNo ? loadingData.OrderNo : '' );

    const [ClientId, setClientId] = useState(loadingData.ClientId ? loadingData.ClientId : null );
    const [clientName, setclientName] = useState(loadingData.ClientName ? loadingData.ClientName : '' );

    const [SourceId, setSourceId] = useState(null);
    const [sourceName, setsourceName] = useState('');

    const [DestinationId, setDestinationId] = useState(loadingData.DestinationId ? loadingData.DestinationId : null );
const [destinationName, setdestinationName] = useState(loadingData.DestinationLocationName ? loadingData.DestinationLocationName : '' );

    const [MaterialId, setMaterialId] = useState(loadingData.MaterialId ? loadingData.MaterialId : null );
    const [materialName, setmaterialName] = useState(loadingData.MaterialName ? loadingData.MaterialName : '' );

    const [VehicleId, setVehicleId] = useState(loadingData.VehicleId ? loadingData.VehicleId : null );
    const [vehicleData, setvehicleData] = useState([]);
const [vehicleSearch, setvehicleSearch] = useState('');
const [VehicleNo, setVehicleNo] = useState(loadingData.VehicleNo ? loadingData.VehicleNo : '' );

    const [VehicleOwnerId, setVehicleOwnerId] = useState(loadingData.OwnerId ? loadingData.OwnerId : null );
    const [ownerName, setownerName] = useState(loadingData.OwnerName ? loadingData.OwnerName : '' );

    const [GPNo, setGPNo] = useState(loadingData.LrNo ? loadingData.LrNo : '');
    const [NetWT, setNetWT] = useState(loadingData.NetWt ? loadingData.NetWt.toString() : '');
const [open, setOpen] = useState(false);
    const [LoadDate, setLoadDate] = useState(loadingData.LoadDate ? new Date(loadingData.LoadDate) : null);
 const [hasBorder, sethasBorder] = useState(false);
 const [Token, setToken] = useState('');
 
 const [isLoading, setisLoading] = useState(false); 
useEffect(() => {
  const getToken = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      //console.log('Retrieved Token:', token);
      setToken(token);
    } catch (err) {
      Alert.alert('Error', err.message);
    }
  };

  getToken(); // ✅ CALL IT HERE
}, []);


useEffect(()=>{
  
    if(sectorSearch.length>3){
        fetchSectors(Token);
    }

},[sectorSearch, Token]);

const fetchSectors = async (Token) => {
  if (sectorSearch.length !== 4) {
    console.log('DO search not 4 digits, skipping API');
    return;
  }
if(!Token){
  Alert.alert('Session Expired', 'Please login again');
  navigation.replace('Login');
  return;
}
  try {
    const url = `${baseURL}/Loading/donumber?dono=${sectorSearch}`;
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${Token}`,
        Accept: 'application/json',
      },
    });

    const rawText = await response.text();
 //   console.log('RAW RESPONSE =>', rawText);
 if (response.status === 401) {
      await AsyncStorage.multiRemove(['token', 'userID']);
      Alert.alert('Session Expired', 'Please login again');
      navigation.replace('Login');
      return;
    }
    if (!rawText) {
      throw new Error('Empty response from server');
    }

    let json;
    try {
      json = JSON.parse(rawText);
    } catch (parseErr) {
      console.log('JSON PARSE FAILED');
      throw parseErr;
    }

    if (response.ok && Array.isArray(json.DoNumberList)) {
      const mappedData = json.DoNumberList.map(item => ({
        label : item.DoNumber,
        value: item.Id,
        SourceLocationName: item.DestinationId,
        DestinationLocationName: item.DestinationId,
        MaterialName: item.MaterialId,
        ClientName: item.ClientId,
        workOrderName: item.WorkOrderOrderNo,
        ClientName: item.ClientName,
        SourceLocationName: item.SourceLocationName,
        DestinationLocationName: item.DestinationLocationName,
        MaterialName: item.MaterialName,
        WorkOrderId: item.WorkOrderId,
        ClientId: item.ClientId,
        SourceId: item.SourceId,
        DestinationId: item.DestinationId,
        MaterialId: item.MaterialId,
      }));
     // console.log('MAPPED DATA =>', mappedData);
      setSectorsData(mappedData);
    } else {
      Alert.alert('Error', 'No DO numbers found');
      console.log('Unexpected API response =>', json);
    }
  } catch (err) {
    console.log('Fetch Sectors Error =>', err);
    Alert.alert('Error', err.message || 'Network error');
  }
};

useEffect(()=>{
    if(vehicleSearch.length>3){
        fetchVehicle(Token);
    }
  },[vehicleSearch, Token]);

const fetchVehicle = async (Token) => {
  if (vehicleSearch.length !== 4) {
    //console.log('vehicl search not 4 digits, skipping API');
    return;
  }
if(!Token){
  Alert.alert('Session Expired', 'Please login again');
  navigation.replace('Login');
  return;
}
  try {
    const url = `${baseURL}/Loading/vehiclelist?vehicleno=${vehicleSearch}`;
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${Token}`,
        Accept: 'application/json',
      },
    });

    const rawText = await response.text();
 //   console.log('RAW RESPONSE =>', rawText);
 if (response.status === 401) {
      await AsyncStorage.multiRemove(['token', 'userID']);
      Alert.alert('Session Expired', 'Please login again');
      navigation.replace('Login');
      return;
    }
    if (!rawText) {
      throw new Error('Empty response from server');
    }

    let json;
    try {
      json = JSON.parse(rawText);
    } catch (parseErr) {
      console.log('JSON PARSE FAILED');
      throw parseErr;
    }

    if (response.ok && Array.isArray(json.VehicleList)) {
      const mappedData = json.VehicleList.map(item => ({
        label : item.VehicleNo,
        value: item.Id,
        OwnerId: item.OwnerId,
        OwnerName: item.OwnerName,
      }));
  //    console.log('MAPPED DATA =>', mappedData);
      setvehicleData(mappedData);
    } else {
      Alert.alert('Error', 'No DO numbers found');
      console.log('Unexpected API response =>', json);
    }
  } catch (err) {
    console.log('Fetch Sectors Error =>', err);
    Alert.alert('Error', err.message || 'Network error');
  }
};

const isValidData= () => {
  if (!GPNo.trim()) {
    Alert.alert('Validation', 'Please enter GP No');
    return false;
  }
  if (!LoadDate) {
    Alert.alert('Validation', 'Please select Load Date');
    return false;
  }
  if (!SectorId) {
    Alert.alert('Validation', 'Please select DO Number');
    return false;
  }
  if (!VehicleId) {
    Alert.alert('Validation', 'Please select Vehicle Number');
    return false;
  }
  if (!NetWT.trim()) {
    Alert.alert('Validation', 'Please enter Total Net Wt');
    return false;
  }
  if (isNaN(NetWT) || Number(NetWT) <= 0) {
    Alert.alert('Validation', 'Please enter a valid Total Net Wt');
    return false;
  }
  if(!WorkOrderId ){
    Alert.alert('Validation', 'Please select valid DO Number to auto fill all work order details');
    return false;
  }
  if(!ClientId){
    Alert.alert('Validation', 'Please select valid DO Number to auto fill Client');
    return false;
  }
  if(!SourceId){
    Alert.alert('Validation', 'Please select valid DO Number to auto fill Source');
    return false;
  }
  if(!DestinationId){
    Alert.alert('Validation', 'Please select valid DO Number to auto fill Destination');
    return false;
  }
  if(!MaterialId){
    Alert.alert('Validation', 'Please select valid DO Number to auto fill Material');
    return false;
  }

  if(!VehicleOwnerId){
    Alert.alert('Validation', 'Please select valid Vehicle Number to auto fill Vehicle Owner');
    return false;
  }
  return true;
};
const handleSubmit = async () => {
  // ✅ 1. Validate form
  if (!isValidData()) {
    return;
  }

  // ✅ 2. Token check
  if (!Token) {
    Alert.alert(
      'Session Expired',
      'Your session has expired. Please login again.',
      [{ text: 'OK', onPress: () => navigation.replace('Login') }]
    );
    return;
  }
if(!Id){
    Alert.alert('Error', 'Invalid Loading Trip ID');
    return;
}
  try {
    setisLoading(true);

    // ✅ 3. Build payload
    const payload = {
      Id :Id,
      GpNo: GPNo,
      LoadDate: LoadDate
        ? moment(LoadDate).format('YYYY-MM-DD')
        : null,
      SectorId,
      WorkOrderId,
      ClientId,
      SourceId,
      DestinationId,
      MaterialId,
      VehicleId,
      VehicleOwnerId,
      NetWt: NetWT ? Number(NetWT) : 0,
    };

    console.log('🚀 SUBMIT PAYLOAD =>', payload);

    // ✅ 4. API Call
    const response = await fetch(`${baseURL}/Loading/update`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${Token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    // ✅ 5. Session expired
    if (response.status === 401) {
      Alert.alert(
        'Session Expired',
        'Please login again to continue.',
        [{ text: 'OK', onPress: () => navigation.replace('Login') }]
      );
      return;
    }

    const data = await response.json();
    console.log('✅ API RESPONSE =>', data);

    // ✅ 6. Success handling
    if (response.ok && data?.result) {
      Alert.alert(
  '✅ Success',
  data.result,
  [
    {
      text: 'OK',
      onPress: () => {
        if (navigation.canGoBack()) {
          navigation.goBack();
        } else {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Dashboard' }], // or Home
          });
        }
      },
    },
  ],
  { cancelable: false }
);

    } else {
      Alert.alert(
        '⚠️ Failed',
        data?.message || 'Failed to create loading trip'
      );
    }

  } catch (err) {
    console.log('❌ Submission Error =>', err);
    Alert.alert(
      'Error',
      err.message || 'Something went wrong. Please try again.'
    );
  } finally {
    setisLoading(false);
  }
};


  
  return (
    <>
  <ScrollView style={styles.container}>
  <StatusBar backgroundColor="#000" barStyle="light-content" />

  {/* HEADER */}
  <View style={styles.header}>
    <Image
      source={require('../../Assets/Images/mine-loading.png')}
      style={styles.headerImage}
    />
    <Text style={styles.headerTitle}>🚚 Update Loading Trip</Text>
  </View>

  {/* FORM CARD */}
  <View style={styles.card}>

    <CustomInput
      labelText="🧾 GP No"
      value={GPNo}
      isMandatory
      placeholdername="Enter GP No"
      onChangeText={t => setGPNo(t)}
    />

    <Calander
      isEvalidate={false}
      labelname="📅 Load Date"
      date={LoadDate}
      open={open}
      isMandatory
      valueDate={LoadDate ? LoadDate.toLocaleDateString('en-GB') : ''}
      onConfirm={date => {
        setOpen(false);
        setLoadDate(date);
      }}
      onCancel={() => setOpen(false)}
      onPress={() => setOpen(true)}
    />

    <CustomDropdown
      labelText={`📄 DO Number :  ${SectorDoNumber}`}

      dropData={sectorsData}
      placeholdername="Select DO Number"
      value={SectorId}
      isMandatory
      onChange={item => {
  setSectorId(item.value);
  setWorkOrderId(item.WorkOrderId);
  setClientId(item.ClientId);
  setSourceId(item.SourceId );
  setDestinationId(item.DestinationId );
  setMaterialId(item.MaterialId);
  setworkOrderName(item.workOrderName);
  setclientName(item.ClientName);
  setsourceName( item.SourceLocationName);
  setdestinationName(item.DestinationLocationName);
  setmaterialName(item.MaterialName);

}}

      onChangeText={t => setSectorSearch(t)}
    />
    <CustomInput
  labelText="📑 Work Order"
  value={workOrderName}
  placeholdername="Auto Selected Work Order"
  isMandatory
  iseditable={false}
/>
<CustomInput
  labelText="🏢 Client"
  value={clientName}
  placeholdername="Auto Selected Client"
  isMandatory
  iseditable={false}
/>


    <CustomInput
  labelText="⛏️ Source"
  value={sourceName}
  placeholdername="Auto Selected Source"
  isMandatory
  iseditable={false}
/>


   <CustomInput
  labelText="📍 Destination"
  value={destinationName}
  placeholdername="Auto Selected Destination"
  isMandatory
  iseditable={false}
/>


 <CustomInput
  labelText="🧱 Material"
  value={materialName}
  placeholdername="Auto Selected Material"
  isMandatory
  iseditable={false}
/>

    <CustomDropdown
      labelText={`🚛 Vehicle Number : ${VehicleNo}`}
      dropData={vehicleData}
      placeholdername="Select Vehicle Number"
      value={VehicleId}
      isMandatory
      onChange={item => {setVehicleId(item.value)
      setownerName(item.OwnerName);
      setVehicleOwnerId(item.OwnerId);
      }}
      onChangeText={t => setvehicleSearch(t)}
    />

    <CustomInput
      labelText="👤 Vehicle Owner"
      value={ownerName}
      placeholdername="Auto Select Vehicle Owner"
      isMandatory
      iseditable={false}
      onChange={item => setVehicleOwnerId(item.Id)}
    />

    <CustomInput
      labelText="⚖️ Total Net Wt"
      value={NetWT}
      keyboardTypename="numeric"
      placeholdername="0.00"
      isMandatory
      onChangeText={t => setNetWT(t)}
    />

    <TouchableOpacity onPress={handleSubmit} 
    disabled={isLoading}
    style={styles.submitBtn}>
      {isLoading ? (
        <ActivityIndicator size="small" color="#fff" />
      ) : (
      <Text style={styles.submitText}>✅ UPDATE</Text>
      )}
    </TouchableOpacity>
  </View>
</ScrollView>
 <Text style={styles.footerText}>© Universal Logistics</Text>
 </>
);

}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  header: {
    alignItems: 'center',
    marginTop: 50,
    marginBottom: 20,
  },

  headerImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    marginBottom: 10,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: baseColor1,
  },

  card: {
    margin: 12,
    paddingVertical: 20,
    paddingHorizontal: 8,
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 0.5,
    borderColor: '#ccc',
    elevation: 4,
  },

  submitBtn: {
    backgroundColor: '#1F2937',
    paddingVertical: 14,
    marginTop: 20,
    marginHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
  },

  submitText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
   footerText: {
    textAlign: 'center',
    color: '#9CA3AF',
    fontSize: 11,
    marginTop: 10,
  },
});


export default UpdateLoading