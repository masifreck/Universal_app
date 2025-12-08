import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
} from 'react-native';
import React from 'react';
import DatePicker from 'react-native-date-picker';
import { border, redDropdown } from './constant';
const Calander = ({
  num,
  open,
  date,
  onConfirm,
  onCancel,
  onPress,
  valueDate,
  isEvalidate = true,
  labelname,
  isMandatory = false,
  hasBorder = false,
}) => {
  const selectedDate = date === '' ? new Date() : date;
 // console.log(selectedDate);
  return (
    <>
      <Text style={styles.levelText}>
        {isEvalidate ? `E-Validity Date ${num}` : labelname}
        {isMandatory && <Text style={{color: 'red'}}>*</Text>}
      </Text>
<TouchableOpacity onPress={onPress}>
      <View
        style={[
          styles.inputContainer,
          {
            borderWidth: hasBorder && isMandatory ? 0.9 : 0,
            borderColor: hasBorder && isMandatory ? 'red' : border,
            elevation: 3,
          },
        ]}>
          
        <TextInput
          placeholderTextColor={'#6c6f73'}
          style={[
            styles.input1,
            {
              color: '#000000',
            },
          ]} // Set color to black
          placeholder={'DD-MM-YYYY'}
          autoCorrect={false}
          value={valueDate}
        />
        <DatePicker
          mode="date"
          modal
          open={open}
          date={selectedDate}
          onConfirm={onConfirm}
          onCancel={onCancel}
          maximumDate={new Date()}
        />
        
          <Image
            style={{height: 40, width: 40, marginLeft: 'auto'}}
            source={require('../Assets/Images/calendar.png')}
          />
    
      </View>
          </TouchableOpacity>
    </>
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
    width: '95%',
    margin: 10,
    borderRadius: 15,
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
    backgroundColor: redDropdown,
    borderRadius: 5,
    marginTop: 20,
    marginBottom: 0,
    height: 50,
    width: '90%',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 20,
  },
  inputContainer: {
    width: '90%',
    backgroundColor: redDropdown,
    flexDirection: 'row',
    paddingHorizontal: 15,
    borderRadius: 10,
    alignItems: 'center',
    borderColor: 'black',
    alignSelf: 'center',
    height: 50,
  },
  levelText: {
    alignItems: 'flex-start',
    padding: 5,
    marginLeft: '5%',
    color: 'black',
    fontSize: 13,
    fontFamily: 'PoppinsMedium',
  },
  dropdown: {
    height: 50,
    width: '90%',
    borderColor: 'black',
    borderRadius: 8,
    paddingHorizontal: 8,
    alignSelf: 'center',
    backgroundColor: '#cedff0',
    paddingHorizontal: 15,
  },
});

export default Calander;
