import { View, Text } from 'react-native'
import React from 'react'

import StockReportSummary from './StockReportSummary'
import RenderStockCard from './RenderStockCard'


interface SearchedCurrentStockProps{
  route:{
    params:{
      searchedReport:object,
      searchReport:object,
    }
  }
}
const SearchedCurrentStock = ({route}:SearchedCurrentStockProps) => {
  const {searchedReport}=route.params ||{}
  const {searchReport}=route.params ||{}
  //console.log('hb');
  //console.log(searchedReport)
  return (
    
    <View className='flex-1 mb-[250px]'>
      
      <StockReportSummary data={searchedReport}/>
      <RenderStockCard pageDetails={searchReport} data={searchedReport}/>
    </View>
  )
}

export default SearchedCurrentStock