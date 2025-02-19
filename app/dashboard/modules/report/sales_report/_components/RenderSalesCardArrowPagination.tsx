import { View, Text, FlatList, TouchableOpacity } from 'react-native'
import React from 'react'
import dayjs from 'dayjs'
import { DataTable } from 'react-native-paper';
import { getSalesReportP } from '@/actions/reportActions';
import CustomLoader from '@/components/CustomLoader';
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
  const [minIndex, setMinIndex] = React.useState(page * pageSize)
  const [maxIndex, setMaxIndex] = React.useState((page + 1) * pageSize)

  const totalItems = data?.count || 0;
  return (
    <View className='text-[#635757]'>

      <FlatList
        nestedScrollEnabled
        showsVerticalScrollIndicator
        data={salesData}
        keyExtractor={(item) => item?.id}
        renderItem={({ item }) => (


          <TouchableOpacity className='bg-zinc-200 border-b border-zinc-400 w-full  p-5'>
            <View className='flex flex-row justify-between items-center'><Text className='text-lg font-semibold'>Inv No. {item?.invoice_number}</Text><Text className='font-semibold'>{item?.payment_methods[0].amount} BDT</Text></View>
            <View className='flex flex-row justify-between items-center'><Text className=''>{dayjs(item?.issue_date).format('d MMM,YYYY')}</Text><Text className='font-semibold'>{item?.due == 0 && <Text className='text-green-500'>Paid</Text>}</Text></View>
            <View className='flex flex-row justify-between items-center'><Text className=''>{item?.payment_methods[0].method}</Text></View>
            <View className='flex flex-row justify-between items-center'><Text className=''>{item?.Location[0]?.name}</Text></View>
          </TouchableOpacity>
        )}
        ListFooterComponent={<DataTable>
          <DataTable.Pagination
            page={page}
            numberOfPages={Math.ceil(totalItems / pageSize)}
            onPageChange={async(newpage:number) => {
              setLoading(true)
              setPage(newpage)
              setMinIndex((newpage-1)*pageSize)
              setMaxIndex(Math.min(newpage*pageSize,totalItems))
              const updatedPageDetails={...pageDetails,pageno:newpage}
              getSalesReportP({ salesReport: updatedPageDetails })
                .then(result => {
                  if (result !== undefined) {
                    // //console.log('gg')
                    setLoading(false)
                    //  //console.log(result?.r)
                    setSalesData(result?.results || [])

                  }
                })
            }}
            label={`${page} of ${Math.ceil(totalItems/pageSize)}`}
            // label={`${minIndex + 1}-${maxIndex} of ${totalItems}`}

          />
        </DataTable>}
        ListHeaderComponent={<Text className='text-center p-2'>Sales List</Text>}
      />
      {loading && (<CustomLoader visible={loading} />)}
    </View>
  )
}

export default RenderSalesCard