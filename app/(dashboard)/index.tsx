import { View, Text, Button } from 'react-native'
import React, { useEffect } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { router } from 'expo-router'

const Dashboard = () => {

  useEffect(()=>{
    const checkToken=async()=>{
      await AsyncStorage.getItem('persist:LifeStylePOS')
      .then(result=>{
        console.log(result)
      })
      
    }
    checkToken()
  },[])

  const handleLogout=async()=>{
    await AsyncStorage.removeItem('persist:LifeStylePOS')
      .then(result=>{
        console.log(result)
        if(result !== null){
          router.push({pathname:'/(login)'})
        }
      })
  }
  return (
    <View className='flex-1 justify-center items-center'>
      <Text>Dashboard</Text>
      <Button title='LogOut' onPress={handleLogout}></Button>
    </View>
  )
}

export default Dashboard