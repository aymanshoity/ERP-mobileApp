import { View, Text } from 'react-native'
import React, { useEffect } from 'react'
import '../global.css'
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import DashboardMain from './dashboard';
import LoginPage from './login';

const WelcomePage = () => {
  const Stack = createNativeStackNavigator();
  
  return (
    <Stack.Navigator>
      {/* <Stack.Screen name="dashboard" component={DashboardMain} /> */}
      <Stack.Screen name="login" component={LoginPage} options={{headerShown:false}} />
    </Stack.Navigator>
  )
}

export default WelcomePage