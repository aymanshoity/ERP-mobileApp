import { View, Text } from 'react-native'
import React from 'react'
import SoldProductReportSummary from './SoldProductReportSummary'
import RenderSoldProductCard from './RenderSoldProductCard'
import Icon from 'react-native-vector-icons/FontAwesome';
interface SearchedSaleReportProps{
  route:{
    params:{
      searchedReport:object,
      searchReport:object,
      
    }
  }
}
const SearchedSoldProductReport = ({route}:SearchedSaleReportProps) => {
  const {searchedReport}=route.params ||{}
  const {searchReport}=route.params ||{}
  console.log('hb');
  console.log(searchedReport.length)


  return (
    <View className='mb-[200px] flex-1'>
       {searchedReport?.length==0 &&
            <View className='flex-1 justify-center items-center  '>
                <Icon name='files-o' color='#D1D5DB' size={64}/>
                <Text className='text-[#D1D5DB]'>No Data</Text>
            </View>}
      {searchedReport?.length>0 && <>
        <SoldProductReportSummary data={searchedReport}/>
      <RenderSoldProductCard pageDetails={searchReport} data={searchedReport}/>
      </>
          
           }
      
    
    </View>
  )
}

export default SearchedSoldProductReport