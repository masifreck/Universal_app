import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
  FlatList,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import CustomInput from '../Components/CustomInput';
import Calander from '../Components/Calander';
import { Dropdown } from 'react-native-element-dropdown'; // Import Dropdown component
import moment from 'moment';

const RegisterMaintenance = ({ route }) => {
  const navigation = useNavigation();
  const { UserId } = route.params;
  const [date, setDate] = useState('');
  const [open, setOpen] = useState(false);

  const [vehicleNumber, setVehicleNumber] = useState('');
  const [noTyre, setNoTyre] = useState('');
  const [driver, setDriver] = useState('');
  const [supervisor, setSupervisor] = useState('');
  const [remarks, setRemarks] = useState('');

  // Dynamic Dropdown State
  const [dropdowns, setDropdowns] = useState([{ id: 1, isOpen: false }]);

  // Sample dropdown data
  const data = [
    { label: 'Option 1', value: 'option1' },
    { label: 'Option 2', value: 'option2' },
    { label: 'Option 3', value: 'option3' },
  ];

  // Function to add/remove dropdowns
  const toggleDropdown = (index) => {
    setDropdowns((prevDropdowns) => {
      const newDropdowns = [...prevDropdowns];

      if (!newDropdowns[index].isOpen) {
        newDropdowns[index].isOpen = true;
        newDropdowns.splice(index + 1, 0, { id: newDropdowns.length + 1, isOpen: false });
      } else {
        newDropdowns[index].isOpen = false;
        newDropdowns.splice(index + 1, 1);
      }

      return newDropdowns;
    });
  };

  const onSubmit = () => {
    // Your submit logic here
  };

  const renderItem = ({ item, index }) => (
    <View key={index}>
      {/* Dynamic Dropdown Section */}
      <View style={styles.dropdownContainer}>
        {item.isOpen && (
            <>
            <Text style={{color:'black'}}>{`${index}`}</Text>
          <Dropdown
            style={styles.dropdown}
            data={data}
            labelField="label"
            valueField="value"
            placeholder="Select an Reason"
            onChange={(item) => console.log(item.value)}
          />
          </>
        )}

        <TouchableOpacity
          style={styles.dropdownButton}
          onPress={() => toggleDropdown(index)}
        >
          <Text style={styles.buttonText}>
            {item.isOpen ? 'Close' : 'Open'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <FlatList
      data={dropdowns}
      keyExtractor={(item) => item.id.toString()}
      ListHeaderComponent={() => (
        <View style={styles.contentContainer}>
          <StatusBar translucent backgroundColor="#0F4C75" barStyle="dark-content" />
          <Text style={styles.headerText}>Enter Details</Text>

          <CustomInput
            labelText="Vehicle No"
            placeholdername="Vehicle No."
            isMandatory={true}
            value={vehicleNumber}
            onChangeText={(t) => setVehicleNumber(t)}
          />

          <CustomInput
            labelText="Type of Tyres"
            placeholdername="Type of Tyres"
            isMandatory={true}
            value={noTyre}
            onChangeText={(t) => setNoTyre(t)}
          />

          <CustomInput
            labelText="Driver Name"
            iseditable={true}
            value={driver}
            onChangeText={(t) => setDriver(t)}
          />

          <CustomInput
            labelText="Supervisor Name"
            iseditable={true}
            value={supervisor}
            onChangeText={(t) => setSupervisor(t)}
          />

          <Calander
            isEvalidate={false}
            labelname="Vehicle In Date"
            date={date}
            open={open}
            isMandatory={true}
            valueDate={date ? date.toLocaleDateString('en-GB').toString() : ''}
            onConfirm={(date) => {
              setOpen(false);
              setDate(date);
            }}
            onCancel={() => setOpen(false)}
            onPress={() => setOpen(true)}
          />

          <Calander
            isEvalidate={false}
            labelname="Vehicle Out Date"
            date={date}
            open={open}
            isMandatory={true}
            valueDate={date ? date.toLocaleDateString('en-GB').toString() : ''}
            onConfirm={(date) => {
              setOpen(false);
              setDate(date);
            }}
            onCancel={() => setOpen(false)}
            onPress={() => setOpen(true)}
          />

          <CustomInput
            labelText="Additional Notes/Remarks"
            iseditable={true}
            value={remarks}
            onChangeText={(t) => setRemarks(t)}
          />
          <Text style={{fontSize:16,color:'black',marginTop:20}}>Select The Reasons</Text>
        </View>
        
      )}
      renderItem={renderItem}
      ListFooterComponent={() => (
        <TouchableOpacity style={styles.submitButton} onPress={onSubmit}>
          <Text style={styles.submitText}>Submit</Text>
        </TouchableOpacity>
      )}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F4C75',
  },
  contentContainer: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 10,
    marginTop: StatusBar.currentHeight,
  },
  headerText: {
    fontSize: 30,
    marginTop: '2%',
    color: 'white',
    fontFamily: 'PoppinsBold',
  },
  dropdownContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
    paddingHorizontal:25,
    gap:10
  },
  dropdown: {
    width: '75%',
    height: 50,
    backgroundColor: '#b1d4e5',
    borderRadius: 8,
    paddingHorizontal: 10,
    marginVertical: 5,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  dropdownButton: {
    backgroundColor: '#0F4C75',
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 5,
    alignItems: 'center',
    width:70,
    height:40
  },
  buttonText: {
    color: '#FFF',
    fontFamily: 'PoppinsBold',
  },
  submitButton: {
    marginTop: 20,
    marginBottom: 50,
    height: 50,
    width: '40%',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0F4C75',
    padding: 10,
    borderRadius: 15,
    alignSelf:'center'
  },
  submitText: {
    color: '#ffffff',
    fontSize: 18,
    fontFamily: 'PoppinsBold',
  },
});

export default RegisterMaintenance;
