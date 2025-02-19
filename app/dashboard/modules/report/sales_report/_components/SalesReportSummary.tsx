import { View, Text } from 'react-native'
import React from 'react'

interface SearchedSaleReportSummaryProps{
data:object
}
const SalesReportSummary = ({data}:SearchedSaleReportSummaryProps) => {

   
  return (
    <View className='p-5'>
      {data.count >0 &&
      <>
      <Text>Summary</Text>
      <View className='flex flex-row justify-between items-center'><Text>Invoices:</Text><Text>{data?.count}</Text></View>
      <View className='flex flex-row justify-between items-center'><Text>Bill:</Text><Text>{data?.total_sales}</Text></View>
      <View className='flex flex-row justify-between items-center'><Text>Sales Discount:</Text><Text>{data?.total_discount}</Text></View>
      <View className='flex flex-row justify-between items-center'><Text>Payment:</Text><Text>{data?.total_payment}</Text></View>
      </>
    }
      
    </View>
  )
}

export default SalesReportSummary
