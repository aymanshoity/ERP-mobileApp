import { View, Text } from 'react-native'
import React from 'react'
import { Card} from 'react-native-paper';
import SubModuleList from './SubModuleList';
const ModuleList = () => {
  return (
    <View>
      <Text>ModuleList</Text>
      <View className='my-4 border border-[#f5f5f5] rounded-lg p-2'>
         <Text className='mb-5'>Reports</Text>
         <View >
         <SubModuleList module={'report'}/>
         </View>

      </View>
    </View>
  )
}

export default ModuleList