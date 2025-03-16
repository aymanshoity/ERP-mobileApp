import { View, Text } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/FontAwesome';
import StockReportSummary from './StockReportSummary'
import RenderStockCard from './RenderStockCard'


interface SearchedStockReportProps{
  route:{
    params:{
      searchedReport:object,
      searchReport:object,
    }
  }
}
const SearchedStockReport = ({route}:SearchedStockReportProps) => {
  const {searchedReport}=route.params ||{}
  const {searchReport}=route.params ||{}
  // console.log('hb');
  // console.log(searchedReport.results.length)
  return (
    <View className='mb-[200px] flex-1'>
       {searchedReport?.results.length ==0 &&
            <View className='flex-1 justify-center items-center  '>
                <Icon name='files-o' color='#D1D5DB' size={64}/>
                <Text className='text-[#D1D5DB]'>No Data</Text>
            </View>}
      {searchedReport?.results.length>0 && <>
        <StockReportSummary data={searchedReport}/>
        <RenderStockCard pageDetails={searchReport} data={searchedReport}/>
      </>
          
           }
      
    </View>
  )
}

export default SearchedStockReport