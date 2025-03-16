import { View, Text, FlatList, TouchableOpacity, ActivityIndicator,SafeAreaView  } from 'react-native'
import React from 'react'
import dayjs from 'dayjs'
import { getSalesReportP } from '@/actions/reportActions';
interface RenderCardProps {
  data: object
  pageDetails: object
}
const RenderSalesCard = ({ data, pageDetails }: RenderCardProps) => {

  // pagination
  const [loading, setLoading] = React.useState(false);
  const [salesData, setSalesData] = React.useState(data?.results || []);
  const [page, setPage] = React.useState(pageDetails?.pageno || 0);
  const [pageSize] = React.useState(pageDetails?.page_size || 10)
  const totalItems = data?.count || 0;
  // console.log(salesData.length)
  return (
    <SafeAreaView  className='text-[#635757] '>
       
    
      <FlatList
        nestedScrollEnabled
        showsVerticalScrollIndicator
        data={salesData}
        keyExtractor={(item) => item?.id}
        renderItem={({ item }) => (

         <TouchableOpacity className='bg-zinc-200 border-b border-zinc-400 w-full  p-5'>
            <View className='flex flex-row justify-between items-center'><Text className='text-lg font-semibold'>Inv No. {item?.invoice_number}</Text><Text className='font-semibold'>{item?.payment_methods[0].amount.toLocaleString('en-IN')} BDT</Text></View>
            <View className='flex flex-row justify-between items-center'><Text className=''>{dayjs(item?.issue_date).format('DD MMM, YYYY')}</Text><Text className='font-semibold'>{item?.due == 0 && <Text className='text-green-500'>Paid</Text>}</Text></View>
            <View className='flex flex-row justify-between items-center'><Text className=''>{item?.payment_methods[0].method}</Text></View>
            <View className='flex flex-row justify-between items-center'><Text className=''>{item?.Location[0]?.name}</Text></View>
          </TouchableOpacity>
          
        )}
        onEndReached={() => {
          if(salesData.length>4){
            setLoading(true)
            const nextPage=page+1;
            const updatedPageDetails={...pageDetails,pageno:nextPage}
            getSalesReportP({ salesReport: updatedPageDetails })
              .then(result => {
                if (result !== undefined) {
                  setLoading(false)
                  setPage(nextPage)
                  setSalesData([...salesData,...result?.results] )
  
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
        
        ListHeaderComponent={pageDetails.start!=='' &&  <Text className='text-center font-medium p-2'> {dayjs(pageDetails.start).format('DD MMM,YYYY')} - {dayjs(pageDetails.end).format('DD MMM,YYYY')}</Text>}
      />
    
    </SafeAreaView >
  )
}

export default RenderSalesCard