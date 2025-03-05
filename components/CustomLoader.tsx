import { View, Text, Dimensions, StyleSheet, Modal } from 'react-native'
import React, { useEffect } from 'react'
import LottieView from 'lottie-react-native';


type CustomLoaderProps = {
  visible: boolean
}
const CustomLoader = ({ visible }: CustomLoaderProps) => {

  if (!visible) return null
  return (
    <Modal style={styles.overlay}
      transparent={true}
      visible={visible}
      animationType="fade" // Smooth fade-in effect
      statusBarTranslucent={true} // Ensures overlay appears under the status bar
    >
      <View style={styles.overlay}>
      <View className='flex-1 justify-center items-center'>
        <LottieView style={{ flex: 1, width: 100, height: 100 }} source={require('../assets/images/loader.json')} autoPlay loop />
      </View>
      </View>
    </Modal>

  )
}

const styles = StyleSheet.create({
  overlay: {
    flex:1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)', // Semi-transparent background
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 55,
  },
 
});
export default CustomLoader