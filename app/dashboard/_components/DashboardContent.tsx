import { View, Text, KeyboardAvoidingView, Platform,StyleSheet } from 'react-native'
import React from 'react'
import { usePathname } from 'expo-router'
import AppBar from '@/components/AppBar'
import { Surface } from 'react-native-paper'
import Summary from './Summary'
import ModuleList from './ModuleList'
import { useNavigation } from '@react-navigation/native'
import { useSelector } from 'react-redux'
import { RootState, userStore } from '@/redux/store/store'


const DashboardContent = () => {
   const path = usePathname()
     console.log('path', path)
     const navigation=useNavigation()
     
  return (
   <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
   <View className='h-screen  bg-[#fafafa]'>
     <AppBar />
     <View className='pt-8 px-5 '>
       <Surface className='h-fit w-full mb-5 ' elevation={5} style={styles.surface}  >
        <Summary/>
       </Surface>

       <View>
         <ModuleList navigation={navigation} />
       </View>
     </View>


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