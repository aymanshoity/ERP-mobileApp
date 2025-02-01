import { View, Text } from 'react-native'
import React from 'react'
import RenderSalesCard from './RenderSalesCard'
import SalesReportSummary from './SalesReportSummary'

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
  console.log('hb');
  console.log(searchedReport)


  return (
    <View className='pb-[250px]'>
      
      <SalesReportSummary data={searchedReport}/>
      <RenderSalesCard pageDetails={searchReport} data={searchedReport}/>
    
    </View>
  )
}

export default SearchedSaleReport