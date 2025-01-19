import { View, Text } from 'react-native'
import React from 'react'
import RenderSalesCard from './RenderSalesCard'
import SalesReportSummary from './SalesReportSummary'

interface SearchedSaleReportProps{
  route:{
    params:{
      searchedReport:object
    }
  }
}
const SearchedSaleReport = ({route}:SearchedSaleReportProps) => {
  const {searchedReport}=route.params ||{}
  console.log('hb');
  console.log(searchedReport)
  return (
    <View>
      
      <SalesReportSummary data={searchedReport}/>
      <RenderSalesCard data={searchedReport?.results}/>
    </View>
  )
}

export default SearchedSaleReport