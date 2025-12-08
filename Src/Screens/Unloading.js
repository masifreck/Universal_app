import React, {useState, useEffect, useRef} from 'react';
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
  Alert,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {
  ALERT_TYPE,
  Dialog,
  AlertNotificationRoot,
  Toast,
} from 'react-native-alert-notification';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CustomDropdown2 from '../Components/CustomDropdown2';
import { styles } from './StyleUnloading';
const Unloading = () => {
  const navigation = useNavigation();
  const [ChallanNo, setChallanNo] = useState('');
  const [isLoading,setIsLoading]=useState('')
  const [loadingState,setLoadingState]=useState('')
  const [regUnloadingData,setRegUnloadingData]=useState([]);
  const [selectedNo,setSelectedNo]=useState('');
  const [searchNo,setSearchNo]=useState('')
  const[navigateData,setNavigateData]=useState([])
  

  const [UserId, setUserId] = useState(null);
  const [LRNo,setLRNo]=useState('')
  useEffect(() => {
      const getLoginDetails = async () => {
        let UserId = await AsyncStorage.getItem('UserId');
       setUserId(UserId);
      };
     getLoginDetails();
    }, []);
  

  const HandleSubmit = async () => {
    if (ChallanNo.length === 0) {
      {/*Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'ERROR',
        textBody: 'Enter Challan Number',
      });*/}
      Alert.alert('Error','Please Enter Challan No.')
    } else {
      setLoadingState(true)
      setChallanNo('');
      const requestOptions = {
        method: 'GET',
        redirect: 'follow',
      };

      fetch(
        `http://avaneesh.tranzol.com/api/ApiUnloadingChallan/GetUnloadingChallan?lrno=${ChallanNo}`,
        requestOptions,
      )
        .then(response => response.json())
        .then(result => {
          setLoadingState(false)
          console.log(result);
          if (result.results.ErrorMsg.includes('LR No is already unloaded.')) {
            {/*Dialog.show({
              type: ALERT_TYPE.INFO,
              title: 'Info',
              textBody: 'LR No Is Already Unloaded.',
              button: 'close',
            });*/}
            Alert.alert('Error','LR No is already unloaded.')
          } else if (
            result.results.ErrorMsg.includes(
              'LR No is not found in loading trips.',
            )
          ) {
            {/*Dialog.show({
              type: ALERT_TYPE.INFO,
              title: 'Info',
              textBody: 'LR No Is Not Found In Loading Trips',
              button: 'close',
            });*/}
            Alert.alert('Error','challan number not existed')
          } else if (
            result.results.ErrorMsg === '' &&
            result.results.LoadingDetails !== null &&
            result.results.LoadingDetails.length !== 0
          ) {
            navigation.navigate('ShowUnloading', {
              data: result.results.LoadingDetails,
            });
          } else {
            console.log('Something Went Wrong');
            Toast.show({
              type: ALERT_TYPE.DANGER,
              title: 'ERROR',
              textBody: 'Something Went Wrong',
            });
          }
        })
        .catch(error => {
          console.log('challan number error', error);
          Dialog.show({
            type: ALERT_TYPE.DANGER,
            title: 'ERROR',
            textBody: error,
            button: 'close',
          });
        });
    }
  };

  const HandleRegister = async () => {
    let UserId1 = await AsyncStorage.getItem('UserId');
  
    if (LRNo.length === 0) {
      // Show alert if LRNo is empty
      Alert.alert('Error', 'Please Enter Challan No.');
    } else {
      setChallanNo('');
      setIsLoading(true); // Set loading to true when the request starts
  
      const requestOptions = {
        method: 'GET',
        redirect: 'follow',
      };
  
      fetch(
        `http://avaneesh.tranzol.com/api/ApiUnloadingChallan/GetUnloadingChallan?lrno=${LRNo}`,
        requestOptions,
      )
        .then(response => response.json())
        .then(result => {
          console.log(result);
          setIsLoading(false); // Stop loading after the response
  
          if (result.results.ErrorMsg === 'LR No is already unloaded.') {
            // Show alert for 'LR No is already unloaded'
            Alert.alert('Error', 'LR No is already unloaded.');
          } else if (
            result.results.LoadingDetails !== null &&
            result.results.LoadingDetails.length !== 0 &&
            result.results.ErrorMsg !== 'LR No is not found in loading trips.'
          ) {
            // Navigate to 'RegisterUnloading' if the LR is found and not already unloaded
            setLRNo(''); // Clear LRNo after successful result
            navigation.navigate('RegisterUnloading', {
              data: result.results.LoadingDetails,
              UserId: UserId1,
              ChallanNo: ChallanNo,
            });
          } else {
            // If no challan found or other error
            console.log('challan number not existed');
            Alert.alert('Error', result.results.ErrorMsg || 'Challan number not found');
          }
        })
        .catch(error => {
          setIsLoading(false); // Stop loading if there's an error
          console.log('challan number error', error);
          Alert.alert('Error', error.message);
        }); 
    }
  };
  
  useEffect(() => {
    if (navigateData && Object.keys(navigateData).length !== 0) {
      console.log('Navigate Data updated:', navigateData);
      navigation.navigate('RegisterUnloading', {
        data: navigateData,
        ChallanNo: LRNo,
        UserId:UserId,
      });
    }
  }, [navigateData]);
  
  

  const requestOptions = {
    method: 'GET',
    redirect: 'follow',
  };
  useEffect(() => {
    console.log(searchNo);
    // Fetching load type data
    fetch(
      `http://avaneesh.tranzol.com/api/ApiUnloadingChallan/GetUnloadingChallanNew?search=${searchNo}`,
      requestOptions,
    )
      .then(response => response.json())
      .then(result => {
        console.log(result);
        const mappedWorkOrderData = result.results.LoadingDetails.map(item => ({
          value: item.LRNo,
          label: item.SearchLRNo,
          ...item 
        }));
        setRegUnloadingData(mappedWorkOrderData);
      })
      .catch(error => console.error(error));
  }, [searchNo]);
  return (
    <AlertNotificationRoot>
      <ScrollView>
        <StatusBar
          // translucent
          backgroundColor="#0F4C75"
          barStyle="white-content"
        />
        <View style={styles.container}>
          <View
            style={styles.newstyle}>
            <Image
              source={require('../Assets/Images/FG-loading.png')}
              style={styles.image}
            />
          </View>
          {isLoading ? (
              <ActivityIndicator size='medium' color='#0F4C75'/>
            ):(
          <CustomDropdown2
              labelText="Register Unloading"
              dropData={regUnloadingData}
              placeholdername="Register Unloading"
              value={selectedNo}
              isMandatory={true}
              onChange={item => {
               // setVehicleNumberSearch(vehicleNumberSearch);
                setSelectedNo(item.label); 
                setLRNo(item.value)
                setNavigateData(item); // Assuming item contains all necessary data
    console.log('Selected No:', selectedNo);
    console.log('Navigate Data:', navigateData);
                
                // Update the state when the value changes
               
              }}
              onChangeText={t => setSearchNo(t)}
            />)}
          <View style={[styles.inputContainer]}>
            <Image 
              style={styles.leftIcon}
              source={require('../Assets/Images/id-card.png')}
            />
            <TextInput
              placeholderTextColor={'black'}
              style={styles.input}
              placeholder="Enter Challan Number"
              value={ChallanNo}
              onChangeText={text => setChallanNo(text)}
            />
          </View>
         
          <TouchableOpacity style={styles.button1} onPress={HandleSubmit}>
          {loadingState ?(
            <ActivityIndicator size='small' color='white'/>
          ):(
            <Text style={styles.buttonText}>Show Unloading Details</Text>
          )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </AlertNotificationRoot>
  );
};



export default Unloading;
