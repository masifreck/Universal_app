import { View, Text,TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import TyreForm from './TyreForm'
import Icon from 'react-native-vector-icons/FontAwesome'



const BackSingleTyre = () => {
  const [isOpen,setIsOpen]=useState(false)

const HandlePress=()=>{
setIsOpen(!isOpen)
console.log('pressed')
}
  return (
    <>
    <View style={{justifyContent:'center',alignItems:'center',padding:20,flexDirection:'row'}}>
       <TouchableOpacity style={{backgroundColor:'black',borderRadius:18,
        height:110,width:55
      }}>
      </TouchableOpacity>
      <View style={{width:200,height:20,backgroundColor:'lightgray',
        alignItems:'center', justifyContent:'flex-end'}}>
       <View style={{width:20,height:150,backgroundColor:'lightgray',
       
       }}></View>
      </View>
      <TouchableOpacity style={{backgroundColor:'gray',borderRadius:18,
        height:110,width:55
      }} onPress={HandlePress}>
      </TouchableOpacity> 
      
    </View>
    {isOpen &&
    <View style={{paddingHorizontal:20}}>
      
      <TouchableOpacity onPress={HandlePress} style={{marginLeft:'auto'}}>
        <Icon name="close" colore="black" size={30}/>
      </TouchableOpacity>
    <TyreForm/>
   
    </View>}
    </>
  )
}

export default BackSingleTyre