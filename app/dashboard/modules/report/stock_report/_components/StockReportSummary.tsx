import { View, Text } from 'react-native'
import React from 'react'

interface SearchedSaleReportSummaryProps{
data:object
}
const StockReportSummary = ({data}:SearchedSaleReportSummaryProps) => {

   
  return (
    <View className='p-5'>
      <Text className='text-lg font-semibold underline'>Summary</Text>
      <View className='flex flex-row justify-between items-center'><Text>Total Quantity:</Text><Text>{data?.total_quantity}</Text></View>
      <View className='flex flex-row justify-between items-center'><Text>Total Price ( BDT):</Text><Text>{data?.total_selling_price.toLocaleString('en-IN') }</Text></View>
      <View className='flex flex-row justify-between items-center'><Text>List Count:</Text><Text>{data?.count}</Text></View>
      
    </View>
  )
}

export default StockReportSummary