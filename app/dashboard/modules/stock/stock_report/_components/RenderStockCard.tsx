import { View, Text, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native'
import React from 'react'
import { getProductSearchResultforsales } from '@/actions/productDetails';
interface RenderCardProps {
  data: object
  pageDetails: object
}
const RenderStockCard = ({ data, pageDetails }: RenderCardProps) => {

  // pagination
  const [loading, setLoading] = React.useState(false);
  const [stockData, setStockData] = React.useState(data?.results || []);
  const [page, setPage] = React.useState(pageDetails?.pageno || 0);
  const [pageSize] = React.useState(pageDetails?.page_size || 10)
 

  return (
    <View className='text-[#635757]'>

      <FlatList
        nestedScrollEnabled
        showsVerticalScrollIndicator
        data={stockData}
        keyExtractor={(item) => item?.id}
        renderItem={({ item }) => (
          <TouchableOpacity className='bg-zinc-200 border-b border-zinc-400 w-full  p-5'>
            {/* <Text>{item?.id}</Text> */}
            <View className='flex flex-row justify-between items-center'><Text className='text-lg font-semibold'>{item?.title}-{item?.product_code	}</Text><Text className='font-semibold'>Qty. {item?.quantity}</Text></View>
            <View className='flex flex-row justify-between items-center'><Text className=''>{item?.category}</Text><Text className='font-semibold text-red-500'>{item?.Warehouse_name }</Text></View>
            <View className='flex flex-row justify-between items-center'><Text className=''>{item?.Attribute_details}</Text><Text className=''>{item?.selling_price} BDT</Text></View>
            
          </TouchableOpacity>
        )}
        onEndReached={() => {
         if(stockData.length>4){
          setLoading(true)
          const nextPage=page+1;
          const updatedPageDetails={...pageDetails,pageno:nextPage}
          // //console.log(updatedPageDetails)
          getProductSearchResultforsales({ stockReport: updatedPageDetails })
            .then(result => {
              if (result !== undefined) {
                setLoading(false)
                setPage(nextPage)
                setStockData([...stockData,...result?.results] )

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
        // ListHeaderComponent={<Text className='text-center p-2'>Category Stock {data?.count}</Text>}
      />

    </View>
  )
}

export default RenderStockCard