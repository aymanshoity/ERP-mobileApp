import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import tw from 'tailwind-react-native-classnames';
import { LinearGradient } from 'expo-linear-gradient';
const Summary = () => {
  return (
   
      <LinearGradient colors={['#23074D', '#85333E', '#85333E']} locations={[.23, .73, 1]}
        start={{ x: 0.26, y: 0.2 }} end={{ x: 0.78, y: 1 }} style={{ borderRadius: 10 }}
        className='w-full rounded-lg h-fit text-white p-5 pb-10 shadow-lg' >
        <Text className='text-white text-2xl font-bold '>Today's Report</Text>
        <View className='flex flex-row items-center'>
        <View className='w-1/2 flex flex-col items-start justify-center gap-5 mt-5 '>
          <View>
            <Text className='text-white font-light'>Invoices</Text>
            <Text className='text-white text-xl font-bold'>26</Text>
          </View>
          <View>
            <Text className='text-white font-light'>Collection</Text>
            <Text className='text-white text-xl font-bold'>100000</Text>
          </View>
          


        </View>
        <View className='w-1/2 flex flex-col items-start justify-center gap-5  mt-5'>

        <View>
            <Text className='text-white font-light'>Bills</Text>
            <Text className='text-white text-xl font-bold'>1,62,546</Text>
          </View>

          <View>
            <Text className='text-white font-light'>Due</Text>
            <Text className='text-white text-xl font-bold'>2600</Text>
          </View>

        </View>
        </View>

      </LinearGradient>
  

  )
}



export default Summary