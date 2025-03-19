import { View, Text } from 'react-native'
import React from 'react'
import SalesReportSummary from './ProductEntryReportSummary'
import RenderProductEntryCard from './RenderProductEntryCard'
import ProductEntryReportSummary from './ProductEntryReportSummary'
import Icon from 'react-native-vector-icons/FontAwesome';
interface SearchedProductEntryReportProps {
  route: {
    params: {
      searchedReport: object,
      searchReport: object,

    }
  }
}
const SearchedProductEntryReport = ({ route }: SearchedProductEntryReportProps) => {
  const { searchedReport } = route.params || {}
  const { searchReport } = route.params || {}
  // console.log('hb');
  // console.log(searchedReport)


  return (
    <View className='pb-[200px] flex-1'>
      {searchedReport?.results.length == 0 &&
        <View className='flex-1 justify-center items-center  '>
          <Icon name='files-o' color='#D1D5DB' size={64} />
          <Text className='text-[#D1D5DB]'>No Data</Text>
        </View>}
      {searchedReport?.results.length > 0 && <>
        <ProductEntryReportSummary data={searchedReport} />
        <RenderProductEntryCard pageDetails={searchReport} data={searchedReport} />
      </>

      }


    </View>
  )
}

export default SearchedProductEntryReport