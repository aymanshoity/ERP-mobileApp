import { View, Text } from 'react-native'
import React from 'react'
import RenderSalesCard from './RenderSalesCard'
import SalesReportSummary from './SalesReportSummary'
import Icon from 'react-native-vector-icons/FontAwesome';
interface SearchedSaleReportProps{
  route:{
    params:{
      searchedReport:object,
      searchReport:object,
      
    }
  }
}
const SearchedSaleReport = ({route}:SearchedSaleReportProps) => {
  const {searchedReport}=route.params ||{}
  const {searchReport}=route.params ||{}
  // //console.log('hb');
  // //console.log(searchedReport)


  return (
    <View className='pb-[250px] flex-1'>
      {searchedReport?.results.length==0 &&
            <View className='flex-1 justify-center items-center  '>
                <Icon name='files-o' color='#D1D5DB' size={64}/>
                <Text className='text-[#D1D5DB]'>No Data</Text>
            </View>}
      {searchedReport?.results.length>0 && <>
        <SalesReportSummary data={searchedReport}/>
        <RenderSalesCard pageDetails={searchReport} data={searchedReport}/>
      </>
          
           }
      
    
    </View>
  )
}

export default SearchedSaleReport