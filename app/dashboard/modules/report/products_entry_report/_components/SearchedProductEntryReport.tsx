import { View, Text } from 'react-native'
import React from 'react'
import SalesReportSummary from './ProductEntryReportSummary'
import RenderProductEntryCard from './RenderProductEntryCard'
import ProductEntryReportSummary from './ProductEntryReportSummary'

interface SearchedProductEntryReportProps{
  route:{
    params:{
      searchedReport:object,
      searchReport:object,
      
    }
  }
}
const SearchedProductEntryReport = ({route}:SearchedProductEntryReportProps) => {
  const {searchedReport}=route.params ||{}
  const {searchReport}=route.params ||{}
  //console.log('hb');
  //console.log(searchedReport)


  return (
    <View className='pb-[150px]'>
      
      <ProductEntryReportSummary data={searchedReport}/>
      <RenderProductEntryCard pageDetails={searchReport} data={searchedReport}/>
    
    </View>
  )
}

export default SearchedProductEntryReport