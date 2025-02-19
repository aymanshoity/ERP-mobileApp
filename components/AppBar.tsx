import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { Appbar, Avatar } from 'react-native-paper'
import { useDispatch } from 'react-redux'
import { logout } from '@/redux/slices/userSlice'
import { router } from 'expo-router'


const AppBar= () => {
   const dispatch=useDispatch()
   
   const handleLogout=()=>{
      // //console.log('jjhh')
      dispatch(logout())
      // //console.log('jjhh')
      router.push({pathname:'/login'})
   }

   return (
     
      
         <Appbar.Header theme={{ colors: { primary: 'green' } }} className=' mx-5 z-10 '>
           
               
            
            <TouchableOpacity className='border dark:border-white rounded-full'   onPress={handleLogout}>
               <Avatar.Image  size={36} source={require('../assets/images/chuppu.jpg')} />
            </TouchableOpacity>

            <Appbar.Content title={
               <View className='flex flex-col items-start justify-center ml-2 '>
                  <Text className='text-sm font-semibold dark:text-white'>Admin</Text>
                  <Text className='font-semibold dark:text-white'>admin@theicthub.com</Text>
               </View>
            } />
            <Avatar.Image style={{ borderRadius: 5, backgroundColor: '#FFFFF' }} size={36} source={require('../assets/images/IconLSERP.png')} />
         </Appbar.Header>
        
     
   )
}

export default AppBar