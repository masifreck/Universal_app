import React from 'react';
import {View, Text, StyleSheet, TextInput} from 'react-native';
import { border, redDropdown, redDropdownnonedit } from './constant';

const CustomInput = ({
  labelText,
  placeholdername,
  onChangeText,
  value,
  width = '100%',
  keyboardTypename = 'default',
  stringlength = 500,
  hasBorder = false,
  isMandatory = false,
  isend = false,
  isaddress = false,
  multiline = false,
  iseditable=true,
  onBlur
}) => {
  return (
    <>
      <Text style={styles.levelText}>
        {labelText} {isMandatory && <Text style={{color: 'red'}}>*</Text>}
      </Text>
      <View
        style={[
          styles.inputContainer,
          {
               backgroundColor: iseditable ? redDropdown : redDropdownnonedit,
            height: isaddress ? 120 : 50,
            borderWidth: hasBorder && isMandatory ? 0.9 : 0,
            borderColor: hasBorder && isMandatory ? 'red' : 'transparent',
            marginBottom: isend ? 20 : 0,
            borderWidth:0.5,
            borderColor:border,
            elevation:2
          },
        ]}>
        <TextInput
          placeholderTextColor={'grey'}
          style={{
            color:iseditable? 'black': 'grey',

            fontSize: 15,
            width: width,
            marginRight: width === '85%' ? 20 : 0,
          }}
          // default
          autoCorrect={false}
          multiline={multiline}
          maxLength={stringlength}
          // important
          editable={iseditable}
          value={value}
          placeholder={placeholdername}
          keyboardType={keyboardTypename}
          onChangeText={onChangeText}
          onBlur={onBlur}
          
         
        />
      </View>
    </>
  );
};
const styles = StyleSheet.create({
  levelText: {
    alignItems: 'flex-start',
    padding: 5,
    marginLeft: '5%',
    color: 'black',
    fontSize: 13,
    fontFamily: 'PoppinsMedium',
  },

  inputContainer: {
    width: '90%',
 
    flexDirection: 'row',
    paddingHorizontal: 15,
    borderRadius: 10,
    alignItems: 'center',
    borderColor: 'black',
    alignSelf: 'center',
  },
  rightIcon: {
    height: 22,
    width: 22,
  },
  wrongIcon: {
    height: 15,
    width: 15,
    tintColor: 'red',
  },
});

export default CustomInput;
