import { View, Text, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native'
import React from 'react'
import dayjs from 'dayjs'
import { getSalesReportP } from '@/actions/reportActions';
import { getSoldProducts } from '@/actions/invoiceItem';

interface RenderCardProps {
  data: object
  pageDetails: object
}
const RenderSoldProductCard = ({ data, pageDetails }: RenderCardProps) => {

  // pagination
  const [loading, setLoading] = React.useState(false);
  const [soldProductData, setSoldProductData] = React.useState(data || []);
  const [page, setPage] = React.useState(pageDetails?.pageno || 0);
  const [pageSize] = React.useState(pageDetails?.page_size || 10)
 
  return (
    <View className='text-[#635757]'>

      <FlatList
        nestedScrollEnabled
        showsVerticalScrollIndicator
        data={soldProductData}
        keyExtractor={(item) => item?.id}
        renderItem={({ item }) => (
          <TouchableOpacity className='bg-zinc-200 border-b border-zinc-400 w-full  p-5'>
            <View className='flex flex-row justify-between items-center'><Text className='text-lg font-semibold'>Inv No. {item?.Invoice_no}</Text><Text className='font-semibold'>{(item?.price*item?.quantity).toLocaleString('en-IN')} BDT</Text></View>
             <View className='flex flex-row justify-between items-center'><Text className=''>{item?.main_category}</Text><Text className='font-semibold'>{dayjs(item?.issue_date).format('DD MMM, YYYY')}</Text></View>
           <View className='flex flex-row gap-5 items-center justify-between'><Text className=''>Size:{item.Details.split("--").length >1? item.Details.split("--")[1]:''}</Text><Text className=''>Qty. {item?.quantity}</Text></View>
            {/* <View className='flex flex-row justify-between items-center'></View> */}
          </TouchableOpacity>
        )}
       
        ListHeaderComponent={<Text className='text-center p-2'>{dayjs(pageDetails.start).format('DD MMM,YYYY')} - {dayjs(pageDetails.end).format('DD MMM,YYYY')}</Text>}
      />

    </View>
  )
}

export default RenderSoldProductCard;
