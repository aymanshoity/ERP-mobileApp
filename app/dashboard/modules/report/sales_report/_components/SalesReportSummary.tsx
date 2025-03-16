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
      <Text className='underline font-semibold text-lg'>Summary</Text>
      <View className='flex flex-row justify-between items-center'><Text>Invoices:</Text><Text>{data?.count.toLocaleString('en-IN')}</Text></View>
      <View className='flex flex-row justify-between items-center'><Text>Bill:</Text><Text>{data?.total_sales.toLocaleString('en-IN')}</Text></View>
      <View className='flex flex-row justify-between items-center'><Text>Sales Discount:</Text><Text>{data?.total_discount.toLocaleString('en-IN')}</Text></View>
      <View className='flex flex-row justify-between items-center'><Text>Payment:</Text><Text>{data?.total_payment.toLocaleString('en-IN')}</Text></View>
      </>
    }
      
    </View>
  )
}

export default SalesReportSummary
