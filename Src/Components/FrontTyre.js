import { View, Text,TouchableOpacity } from 'react-native'
import React from 'react'
import Tyre from './Tyre'

const FrontTyre = () => {
  return (
    <View style={{justifyContent:'center',alignItems:'center',padding:20,flexDirection:'row'}}>
       <TouchableOpacity style={{backgroundColor:'gray',borderRadius:18,
        height:110,width:55
      }}>
      </TouchableOpacity>
      <View style={{width:200,height:20,backgroundColor:'lightgray',justifyContent:'center',alignItems:'center'}}>
        <Text style={{width:50,height:40,color:'red',backgroundColor:'white',
            borderRadius:5,textAlign:'center',fontWeight:'bold'
        }}>Front</Text>
      </View>
      <TouchableOpacity style={{backgroundColor:'gray',borderRadius:18,
        height:110,width:55
      }}>
      </TouchableOpacity>
    </View>
  )
}

export default FrontTyre