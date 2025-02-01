import { View, Text } from 'react-native'
import React from 'react'
import SubModuleList from './SubModuleList';

interface ModuleListProps{
  navigation:any
}
const ModuleList: React.FC<ModuleListProps> = ({navigation}) => {
  return (
    <View>
    
      <View className='my-4 border border-[#f5f5f5]  rounded-lg p-2 '>
         <Text className='mb-5'>Stock</Text>
         <View >
         <SubModuleList navigation={navigation} module={'stock'}/>
         </View>

      </View>
      <View className='my-4 border border-[#f5f5f5]  rounded-lg p-2 '>
         <Text className='mb-5'>Reports</Text>
         <View >
         <SubModuleList navigation={navigation} module={'report'}/>
         </View>

      </View>
    </View>
  )
}

export default ModuleList