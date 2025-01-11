import { View, Text } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Dashboard from '../app/(dashboard)/index'
import DashboardDrawer from '../components/AppNavigator'
import POS from '../app/(dashboard)/(pos)/index'
import BarcodeScan from '../app/(dashboard)/(barcode_scan)/index'
import Icon from 'react-native-vector-icons/MaterialIcons';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon2 from 'react-native-vector-icons/Fontisto';
const BottomNavBar = () => {
   const Tab=createBottomTabNavigator()
  return (
    <Tab.Navigator initialRouteName='Dashboard'  screenOptions={{tabBarStyle:{
      backgroundColor:'#1F2937',
      height:70,
    },
    headerShown:false,
    tabBarActiveTintColor:'#FFFFFF',
    tabBarInactiveTintColor:'#9CA3AF',
    
    }} >
      <Tab.Screen name='Dashboard' component={DashboardDrawer} options={{tabBarIcon:({color,size})=>(
         <Icon name='dashboard' color={color} size={size}/>
      )}}/>
      <Tab.Screen name='Barcode Scan' component={BarcodeScan} options={{tabBarIcon:({color,size})=>(
         <View className='-top-8 m-2 w-20 h-20 bg-[#fafafa] rounded-full items-center justify-center'>
            <View className='w-16 h-16 bg-[#1F2937] border border-[#1F2937] rounded-full items-center justify-center'>
            <Icons name='barcode-scan' color={color} size={size}/>
            </View>
            
         </View>
        
      )}}/>
      <Tab.Screen name='POS' component={POS} options={{tabBarIcon:({color,size})=>(
         <Icon2 name='shopping-pos-machine' color={color} size={size}/>
      )}}/>
    </Tab.Navigator>
  )
}
// shopping-pos-machine
export default BottomNavBar