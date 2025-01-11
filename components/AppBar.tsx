import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { Appbar, Avatar } from 'react-native-paper'
import { DrawerNavigationProp } from '@react-navigation/drawer'
import { ParamListBase } from '@react-navigation/native'




const AppBar= ({navigation}:any) => {
   

   return (
     
         
         <Appbar.Header className='bg-[#fafafa] mx-5 z-10'>
            <TouchableOpacity onPress={()=>navigation.openDrawer()}>
               <Avatar.Image size={36} source={require('../assets/images/chuppu.jpg')} />
            </TouchableOpacity>

            <Appbar.Content title={
               <View className='flex flex-col items-start justify-center ml-2'>
                  <Text className='text-sm font-semibold'>Admin</Text>
                  <Text className='font-semibold'>admin@theicthub.com</Text>
               </View>
            } />
            <Avatar.Image style={{ borderRadius: 5, backgroundColor: '#FFFFF' }} size={36} source={require('../assets/images/IconLSERP.png')} />
         </Appbar.Header>
        
     
   )
}

export default AppBar