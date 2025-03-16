import { View, Text } from 'react-native'
import React from 'react'

interface SearchedSoldProductReportSummaryProps{
data:object
}
const SoldProductReportSummary = ({data}:SearchedSoldProductReportSummaryProps) => {

   
  return (
    <View className='p-5'>
      <Text className='text-lg font-semibold underline'>Summary</Text>
      <View className='flex flex-row justify-between items-center'><Text>Total Sold Products:</Text><Text>{data?.length}</Text></View>
      
    </View>
  )
}

export default SoldProductReportSummary