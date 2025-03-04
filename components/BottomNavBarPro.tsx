import { View, Text, Keyboard } from 'react-native'
import React, { useEffect, useState } from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Icon from 'react-native-vector-icons/MaterialIcons';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon2 from 'react-native-vector-icons/Fontisto';
import Icon3 from 'react-native-vector-icons/FontAwesome';
import DashboardMain from '@/app/dashboard';
import BarcodeScan from '@/app/dashboard/barcode_scan';
import POS from '@/app/dashboard/pos';
import Profile from '@/app/dashboard/profile';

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
    <Tab.Navigator  initialRouteName="dashboard_tab"  screenOptions={{tabBarStyle:{
      backgroundColor:'#1F2937',
      position:'absolute',
      bottom:0,
      left: 0,
      right: 0,
      height:55,
      zIndex:100,
      display:isKeyBoardVisible? 'none':'flex'
    },
    headerShown:false,
    tabBarActiveTintColor:'#FFFFFF',
    tabBarInactiveTintColor:'#9CA3AF',
    
    }} >
      <Tab.Screen name='dashboard_tab' component={DashboardMain} options={{title:'Dashboard', tabBarIcon:({color,size})=>(
         <Icon name='dashboard' color={color} size={size}/>
      )}}/>
      <Tab.Screen name='barcode_scan' component={BarcodeScan} options={{title:'Barcode Scan', tabBarIcon:({color,size})=>(
         
            <Icons name='barcode-scan' color={color} size={size}/>
        
        
      )}}/>
      <Tab.Screen name='profile' component={Profile} options={{title:'Profile',tabBarIcon:({color,size})=>(
         <Icon3 name='user' color={color} size={size}/>
      )}}/>
      {/* <Tab.Screen name='pos' component={POS} options={{title:'Profile',tabBarIcon:({color,size})=>(
         <Icon2 name='shopping-pos-machine' color={color} size={size}/>
      )}}/> */}
     
    </Tab.Navigator>
  )
}
// shopping-pos-machine
export default BottomNavBarPro