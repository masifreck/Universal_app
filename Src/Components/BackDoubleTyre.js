import { View, Text,TouchableOpacity } from 'react-native'
import React from 'react'

const BackDoubleTyre = () => {
  return (
    <View style={{justifyContent:'center',alignItems:'center',padding:20,flexDirection:'row'}}>
       <TouchableOpacity style={{backgroundColor:'gray',borderRadius:18,
        height:110,width:55,marginRight:10
      }}>
      </TouchableOpacity>
      <TouchableOpacity style={{backgroundColor:'gray',borderRadius:18,
        height:110,width:55
      }}>
      </TouchableOpacity>
      <View style={{width:80,height:20,backgroundColor:'lightgray',
        alignItems:'center', justifyContent:'flex-end'}}>
       <View style={{width:20,height:150,backgroundColor:'lightgray',
       
       }}></View>
      </View>
      <TouchableOpacity style={{backgroundColor:'gray',borderRadius:18,
        height:110,width:55
      }}>
      </TouchableOpacity> 
      <TouchableOpacity style={{backgroundColor:'gray',borderRadius:18,
        height:110,width:55,marginLeft:10
      }}>
      </TouchableOpacity>
    </View>
  )
}

export default BackDoubleTyre