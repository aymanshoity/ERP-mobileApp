import { View, Text, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native'
import React from 'react'
import dayjs from 'dayjs'
import { getSalesReportP } from '@/actions/reportActions';
import { getFilteredEntry } from '@/actions/dateWiseBarcodeEntryActions';

interface RenderCardProps {
  data: object
  pageDetails: object
}
const RenderProductEntryCard = ({ data, pageDetails }: RenderCardProps) => {
 
  // pagination
  const [loading, setLoading] = React.useState(false);
  const [entryData, setEntryData] = React.useState(data?.results || []);
  const [page, setPage] = React.useState(pageDetails?.pageno || 0);
  const [pageSize] = React.useState(pageDetails?.page_size || 10)
 
  console.log(pageDetails)
  return (
    <View className='text-[#635757]'>

      <FlatList
        nestedScrollEnabled
        showsVerticalScrollIndicator
        data={entryData}
        keyExtractor={(item) => item?.id}
        renderItem={({ item }) => (
          <TouchableOpacity className='bg-zinc-200 border-b border-zinc-400 w-full  p-5'>
            <View className='flex flex-row justify-between items-center'><Text className='text-xl font-semibold'>{item?.ProductLocation?.title}-{item?.ProductLocation?.product_code} </Text><Text className='text-sm'>{dayjs(item?.created).format('DD MMM, YYYY')}</Text></View>
             <View className='flex flex-row  items-center'><Text className=''>Color-NA   Size-{item?.ProductLocation?.size}   Qty-{item?.quantity}</Text></View>
            <View className='flex flex-row  items-center'><Text className=''>{item?.ProductLocation?.parent_category}- {item?.ProductLocation?.category}</Text></View>
            <View className='flex flex-row  items-center'><Text className=''>{item?.ProductLocation?.Warehouse_name}</Text></View>
          </TouchableOpacity>
        )}
        onEndReached={() => {
          if(entryData>4){
          setLoading(true)
          const nextPage=page+1;
          const updatedPageDetails={...pageDetails,pageno:nextPage}
          getFilteredEntry({ productEntryReport: updatedPageDetails })
            .then(result => {
              if (result !== undefined) {
                setLoading(false)
                setPage(nextPage)
                setEntryData([...entryData,...result?.results] )

              }
            })
          }
        }}
        onEndReachedThreshold={0.1}

        ListFooterComponent={
          () => {
            return (<View className='flex-1 justify-center items-center'>
              {loading && (<ActivityIndicator size={'large'}/>)}
            </View>)
          }
        }
        ListHeaderComponent={pageDetails?.start !=="" || pageDetails?.end !==""  && <Text className='text-center p-2'> {dayjs(pageDetails.start).format('DD MMM,YYYY')} - {dayjs(pageDetails.end).format('DD MMM,YYYY')}</Text>}
      />

    </View>
  )
}

export default RenderProductEntryCard