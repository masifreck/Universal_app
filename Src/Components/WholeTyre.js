import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import FrontTyre from './FrontTyre'
import BackSingleTyre from './BackSingleTyre'
import BackDoubleTyre from './BackDoubleTyre'

const WholeTyre = () => {
  return (
    <ScrollView style={{flex:1}}>
    <View style={{ justifyContent:'center',paddingVertical:50}}>
      <FrontTyre/>
      <BackSingleTyre/>
      <BackDoubleTyre/>
      <BackDoubleTyre/>
    </View>
    </ScrollView>
  )
}

export default WholeTyre