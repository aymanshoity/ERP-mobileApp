import { View, Text, Dimensions ,StyleSheet} from 'react-native'
import React, { useEffect } from 'react'
import Lottie from 'lottie-react-native';
import LottieView from 'lottie-react-native';

const {height,width}=Dimensions.get('screen')


const CustomLoader = () => {
   
 
  return (
    <View className='flex-1 justify-center items-center'>
      <Text>fj</Text>
      <LottieView style={{flex:1,width:200,height:200}} source={require('../../../../../../assets/images/loader.json')} autoPlay loop />
    </View>
  )
}

const styles = StyleSheet.create({
   overlay: {
     position: 'absolute',
     top: 0,
     left: 0,
     width,
     height,
     backgroundColor: 'rgba(0, 0, 0, 0.6)', // Semi-transparent background
     justifyContent: 'center',
     alignItems: 'center',
     zIndex: 1000,
   },
   animation: {
     width: 150,
     height: 150,
   },
 });
export default CustomLoader