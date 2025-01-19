import { View, Text ,FlatList, TouchableOpacity} from 'react-native'
import React from 'react'
import dayjs from 'dayjs'
interface RenderCardProps{
  data:object
  }
const RenderSalesCard = ({data}:RenderCardProps) => {
  return (
    <View  className='text-[#635757]'>
     
       <FlatList
                nestedScrollEnabled
                showsVerticalScrollIndicator
                data={data}
                keyExtractor={(item) => item?.id}
                renderItem={({ item }) => (
                  <TouchableOpacity   className='bg-zinc-200 border-b border-zinc-400 w-full  p-3 '>
                    <View className='flex flex-row justify-between items-center'><Text className='text-lg font-semibold'>Inv No. {item?.invoice_number}</Text><Text className='font-semibold'>{item?.payment_methods[0].amount	} BDT</Text></View>
                    <View className='flex flex-row justify-between items-center'><Text className=''>{dayjs(item?.issue_date).format('d MMM,YYYY')}</Text><Text className='font-semibold'>{item?.due==0 && <Text className='text-green-500'>Paid</Text>	}</Text></View>
                    <View className='flex flex-row justify-between items-center'><Text className=''>{item?.payment_methods[0].method	}</Text></View>
                    <View className='flex flex-row justify-between items-center'><Text className=''>{item?.Location[0]?.name}</Text></View>
                  </TouchableOpacity>
                  // style={{ width: 80, height: 80, backgroundColor: '#1F2937', borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginRight: 10 }}
                )}
              />
    </View>
  )
}

export default RenderSalesCard