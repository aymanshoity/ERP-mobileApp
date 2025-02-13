import { View, Text, KeyboardAvoidingView, Platform,StyleSheet, ScrollView } from 'react-native'
import React from 'react'
import { usePathname } from 'expo-router'
import AppBar from '@/components/AppBar'
import { Surface } from 'react-native-paper'
import Summary from './Summary'
import ModuleList from './ModuleList'
import { useNavigation } from '@react-navigation/native'
import { useSelector } from 'react-redux'
import { RootState, userStore } from '@/redux/store/store'
import AnimatedStackCard from './AnimatedStackCard'
import AnimatedStackSummaryCard from './AnimatedStackSummaryCard'


const DashboardContent = () => {
   const path = usePathname()
     console.log('path', path)
     const navigation=useNavigation()
     
  return (
   <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
   <View className='h-screen  bg-[#fafafa]'>
     <AppBar />
     <ScrollView>
     <View className='pt-8 px-8 my-44'>
       <View className='h-fit w-full mb-36  '  style={styles.surface}  >
        {/* <Summary/> */}
        <AnimatedStackSummaryCard/>
        {/* <AnimatedStackCard/> */}
       </View>

        {/* <View>
         <ModuleList navigation={navigation} />
       </View> */}
     </View> 
     </ScrollView>
    


   </View>
 </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
   surface: {
     padding: 0,
     backgroundColor: '#fafafa',
     borderRadius: 8,
   }
 })
export default DashboardContent