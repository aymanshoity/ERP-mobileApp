import { View, Text, TouchableOpacity, TextInput, Button, KeyboardAvoidingView, ScrollView, Platform } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { DatePickerModal, registerTranslation, en } from 'react-native-paper-dates';
import { format } from 'date-fns';
import { Dropdown } from 'react-native-element-dropdown';
import { useSelector } from 'react-redux';
import { getAllLocationsPlain, getAllTransferLocation } from '@/actions/warehouseActions';
import { getSalesReportP } from '@/actions/reportActions';
import CustomLoader from '@/components/CustomLoader';
import { useNavigation } from '@react-navigation/native';
import { getProductSearchResultforsales } from '@/actions/productDetails';
registerTranslation('en', en)// Register the locale globally


type stockReport = {
  keyword: string;
  outlet: any;
};

const SearchStock = () => {

  const [outletList, setOutletList] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const navigation = useNavigation()
  const user = useSelector((state) => state?.userInfo)
  let searchReport = useRef({
    keyward: ' ',
    location: '',
    category:'',
    pageno: 1,
    page_size: 10,
  })
    // //console.log(searchReport.current)


    ;

  useEffect(() => {
    getAllTransferLocation()
      .then(result => {
        if (result !== undefined) {
          // //console.log('hi')
          // //console.log(result)
          setOutletList(result)
        }

      })
  }, [])


  const Outlets = [
    { label: 'All', value: '' },
    ...outletList?.map((outlet) =>
      ({ label: `${outlet?.name}`, value: outlet?.id })
    )
  ];

  const handleSearch = () => {
    setLoading(true)
    getProductSearchResultforsales({ stockReport: searchReport.current })
      .then(result => {
        if (result !== undefined) {
          setLoading(false)
          // //console.log(result)
          navigation.navigate('searched_stock_report', { searchedReport: result, searchReport: searchReport.current })
        }
      })
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView keyboardShouldPersistTaps='handled' className='bg-white h-full p-5 mb-28'>

        {/* <Text className='text-center mb-8 text-xl text- font-semibold'>Search Sales Report</Text> */}
        <View className=' bg-zinc-100 p-5 mt-20'>
          {/* Keyword */}
          <View className='mb-4'>
            <View className='flex flex-col justify-center items-start gap-2 mb-1'>
              <Text>Keyword:</Text>

              <TextInput
                placeholder='Enter your keyword'
                className='bg-white w-full p-3 rounded-sm'
                onChangeText={(text) => {
                  searchReport.current.keyward = text
                  // //console.log(searchReport.current.keyward)
                }}

              />

            </View>

            {/* Outlet */}
            <View className='mb-4'>
              <View className='flex flex-col justify-center items-start gap-2 mb-1'>
                <Text>Outlet:</Text>

                <Dropdown
                  style={{ width: '100%', backgroundColor: '#fafafa', padding: 10 }}
                  data={Outlets}
                  maxHeight={300}
                  labelField="label"
                  valueField="value"
                  searchPlaceholder="Search..."
                  onChange={(text) => searchReport.current.location = text.value}
                  value={searchReport.current.location}

                />

              </View>

            </View>

            {/* Search Button */}
            <TouchableOpacity className=''>
              <Button title="Search" onPress={handleSearch} />
            </TouchableOpacity>
            {/* <Button title='move' onPress={()=>navigation.navigate('indicator')}/> */}
          </View>

          {/* DatePicker Modal */}

          {loading && (<CustomLoader visible={loading} />)}
        </View>
      </ScrollView>

    </KeyboardAvoidingView>
  );
};

export default SearchStock;
