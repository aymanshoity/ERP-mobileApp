import { View, Text } from 'react-native'
import React from 'react'
import RenderSalesCard from './RenderStockCard'


interface SearchedStockReportProps{
  route:{
    params:{
      searchedReport:object
    }
  }
}
const SearchedStockReport = ({route}:SearchedStockReportProps) => {
  const {searchedReport}=route.params ||{}
  console.log('hb');
  console.log(searchedReport)
  return (
    <View>
      
      {/* <SalesReportSummary data={searchedReport}/>
      <RenderSalesCard data={searchedReport?.results}/> */}
    </View>
  )
}

export default SearchedStockReport