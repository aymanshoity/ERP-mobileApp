import { View, Text } from 'react-native'
import React from 'react'

interface SearchedProductEntryReportSummaryProps{
data:object
}
const ProductEntryReportSummary = ({data}:SearchedProductEntryReportSummaryProps) => {
 const total=data.results?.length
   
  return (
    <View className='p-5'>
      <Text className='text-lg underline font-semibold'>Summary</Text>
      <View className='flex flex-row justify-between items-center'><Text>Total Quantity:</Text><Text>{data?.results?.reduce((acc, item) => acc + item.quantity, 0)}</Text></View>

   
      
    </View>
  )
}

export default ProductEntryReportSummary