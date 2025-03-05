import { View, Text } from 'react-native'
import React from 'react'

interface SearchedSaleReportSummaryProps{
data:object
}
const StockReportSummary = ({data}:SearchedSaleReportSummaryProps) => {
  const total_stock=data?.results.reduce((acc, item) => acc + item.quantity, 0)
  const total_selling=data?.results.reduce((acc, item) => acc + parseFloat(item.selling_price)*item.quantity, 0)
   
  return (
    <View className='p-5 mb-8'>
      <Text className='text-lg font-semibold underline'>Summary</Text>
      <View className='flex flex-row justify-between items-center'><Text>Category Stock:</Text><Text>{data?.count}</Text></View>
      <View className='flex flex-row justify-between items-center'><Text>Total Stock:</Text><Text>{total_stock}</Text></View>
      <View className='flex flex-row justify-between items-center'><Text>Total Sale:</Text><Text>{total_selling.toLocaleString('en-US')}</Text></View>
      
    </View>
  )
}

export default StockReportSummary