import { View, Text, Dimensions, StyleSheet, Modal, Image } from 'react-native'
import React, { useEffect } from 'react'
import LottieView from 'lottie-react-native';


type CustomScannerProps = {
  visible: boolean
}
const CustomScanner = ({ visible }: CustomScannerProps) => {

  if (!visible) return null
  return (
    <Modal style={styles.overlay}
      transparent={true}
      visible={visible}
      animationType="fade" // Smooth fade-in effect
      statusBarTranslucent={true} // Ensures overlay appears under the status bar
    >
      <View style={styles.overlay}>
      <View className='flex-1 justify-center items-center '>
      <View className=' '>
         <LottieView  style={{ flex: 1, width: 600, height: 300,opacity:0.45,  marginTop:10}} source={require('../assets/images/scan.json')} autoPlay loop />
      </View>
      </View>
      </View>
    </Modal>

  )
}

const styles = StyleSheet.create({
  overlay: {
    flex:1,
    backgroundColor: 'rgba(0, 0, 0, .45)', // Semi-transparent background
    justifyContent: 'center',
    alignItems: 'center',
  },
 
});
export default CustomScanner