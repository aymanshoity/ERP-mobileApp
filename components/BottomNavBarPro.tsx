import { View, Text, Keyboard } from 'react-native'
import React, { useEffect, useState } from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Icon from 'react-native-vector-icons/MaterialIcons';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon2 from 'react-native-vector-icons/Fontisto';
import DashboardMain from '@/app/dashboard';
import BarcodeScan from '@/app/barcode_scan';
import POS from '@/app/pos';

const BottomNavBarPro = () => {
   const Tab=createBottomTabNavigator()
   const [isKeyBoardVisible,setIsKeyboardVisible]=React.useState(false)
   useEffect(()=>{
      const showSubscription=Keyboard.addListener('keyboardDidShow',()=>{
         setIsKeyboardVisible(true)
      })
      const hideSubscription=Keyboard.addListener('keyboardDidHide',()=>{
         setIsKeyboardVisible(false)
      })
      return ()=>{
         showSubscription.remove()
         hideSubscription.remove()
      }
   },[])
  return (
    <Tab.Navigator initialRouteName="dashboard"  screenOptions={{tabBarStyle:{
      backgroundColor:'#1F2937',
      height:55,
      display:isKeyBoardVisible? 'none':'flex'
    },
    headerShown:false,
    tabBarActiveTintColor:'#FFFFFF',
    tabBarInactiveTintColor:'#9CA3AF',
    
    }} >
      <Tab.Screen name='dashboard' component={DashboardMain} options={{title:'Dashboard', tabBarIcon:({color,size})=>(
         <Icon name='dashboard' color={color} size={size}/>
      )}}/>
      <Tab.Screen name='barcode_scan' component={BarcodeScan} options={{title:'Barcode Scan', tabBarIcon:({color,size})=>(
         <View className='-top-8 m-2 w-20 h-20 bg-[#fafafa] rounded-full items-center justify-center'>
            <View className='w-16 h-16 bg-[#1F2937] border border-[#1F2937] rounded-full items-center justify-center'>
            <Icons name='barcode-scan' color={color} size={size}/>
            </View>
            
         </View>
        
      )}}/>
      <Tab.Screen name='pos' component={POS} options={{title:'POS',tabBarIcon:({color,size})=>(
         <Icon2 name='shopping-pos-machine' color={color} size={size}/>
      )}}/>
     
    </Tab.Navigator>
  )
}
// shopping-pos-machine
export default BottomNavBarPro