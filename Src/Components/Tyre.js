import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'

const Tyre = () => {
  return (
    <View style={{flex:1,alignItems:'center',justifyContent:'center'}}>
      <TouchableOpacity style={{backgroundColor:'gray',borderRadius:20,
        height:100,width:60
      }}>

      </TouchableOpacity>
    </View>
  )
}

export default Tyre