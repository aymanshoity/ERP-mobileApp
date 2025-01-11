import { View, Text, Button, StyleSheet ,ScrollView} from 'react-native'
import React, { useEffect } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { router } from 'expo-router'
import Summary from './_components/Summary'
import { Surface } from 'react-native-paper'
import AppNavigator from '@/components/AppNavigator'
import AppBar from '@/components/AppBar'

const Dashboard = () => {

  
  return (
    <ScrollView className='h-screen  bg-[#fafafa]'>
     
      <View className='pt-8 px-5 '>
      <Surface className='h-fit w-full mb-5 '  elevation={5} style={styles.surface}  >
              <Summary/>
      </Surface>
      </View>
     
      
    </ScrollView>
  )
}

const styles=StyleSheet.create({
  surface: {
    padding: 0,
    backgroundColor: '#fafafa',
    borderRadius:8,
}})

export default Dashboard