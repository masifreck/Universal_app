import { View, Text, TextInput, TouchableOpacity } from 'react-native'
import React from 'react'

const TyreForm = () => {
  return (
    <View style={{justifyContent:'center',alignItems:'center',width:'100%',backgroundColor:'white'
      ,zIndex:10,padding:20,borderRadius:10,elevation:4
    }}>
        {console.log('isopen called')}
      <Text>Enter Details</Text>
      <Text>Tyre Position:</Text>
      <TextInput
      placeholder='Enter Tyre Company'
      style={{width:'90%',height:40,borderRadius:10,borderWidth:0.5,borderColor:'black'}}
      />
      <TouchableOpacity style={{backgroundColor:'blue',width:'80%',height:40,
        justifyContent:'center',alignItems:'center',borderRadius:10,marginTop:20
      }}>
        <Text style={{color:'white',fontWeight:'bold'}}>Sumbit</Text>
      </TouchableOpacity>
    </View>
  )
}

export default TyreForm