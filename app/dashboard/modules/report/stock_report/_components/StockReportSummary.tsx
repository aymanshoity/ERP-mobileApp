import { View, Text } from 'react-native'
import React from 'react'

interface SearchedSaleReportSummaryProps{
data:object
}
const StockReportSummary = ({data}:SearchedSaleReportSummaryProps) => {

   
  return (
    <View className='p-5'>
      <Text>Summary</Text>
      <View className='flex flex-row justify-between items-center'><Text>Invoices:</Text><Text>{data?.count}</Text></View>
      <View className='flex flex-row justify-between items-center'><Text>Bill:</Text><Text>{data?.count}</Text></View>
      <View className='flex flex-row justify-between items-center'><Text>Sales Discount:</Text><Text>{data?.count}</Text></View>
      <View className='flex flex-row justify-between items-center'><Text>Product Discount:</Text><Text>{data?.count}</Text></View>
      <View className='flex flex-row justify-between items-center'><Text>Payment:</Text><Text>{data?.count}</Text></View>
   
      
    </View>
  )
}

export default StockReportSummary