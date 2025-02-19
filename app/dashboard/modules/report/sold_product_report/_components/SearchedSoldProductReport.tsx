import { View, Text } from 'react-native'
import React from 'react'
import SoldProductReportSummary from './SoldProductReportSummary'
import RenderSoldProductCard from './RenderSoldProductCard'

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
  //console.log('hb');
  //console.log(searchedReport)


  return (
    <View className='mb-[300px]'>
      
      <SoldProductReportSummary data={searchedReport}/>
      <RenderSoldProductCard pageDetails={searchReport} data={searchedReport}/>
    
    </View>
  )
}

export default SearchedSoldProductReport