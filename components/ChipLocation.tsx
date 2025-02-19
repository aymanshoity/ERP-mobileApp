import { View, Text, TouchableOpacity, Image, Pressable } from 'react-native'
import React from 'react'



const ChipLocation = () => {
  //  //console.log(isLocationPressed)
  return (
    <View className='z-10'>
      <TouchableOpacity  >
                <Image style={{ height: '40', width: '50', borderRadius: 8 }} source={require('../assets/images/chip.png')} />
      
              </TouchableOpacity >
             
    </View>
  )
}

export default ChipLocation