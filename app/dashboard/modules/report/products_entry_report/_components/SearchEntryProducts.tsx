import { View, Text, TouchableOpacity, TextInput, Button, KeyboardAvoidingView, ScrollView, Platform } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { DatePickerModal, registerTranslation, en } from 'react-native-paper-dates';
import { format } from 'date-fns';
import { List } from 'react-native-paper';
import { Dropdown } from 'react-native-element-dropdown';
import { useSelector } from 'react-redux';
import { getAllLocation, getAllLocationsPlain } from '@/actions/warehouseActions';
import { getSalesReportP } from '@/actions/reportActions';
import CustomLoader from '@/components/CustomLoader';
import { useNavigation } from '@react-navigation/native';
import { getAllCategory } from '@/actions/categoryActions';
import { getAllContactMerchandiser } from '@/actions/contactActions';
import { getFilteredEntry } from '@/actions/dateWiseBarcodeEntryActions';
registerTranslation('en', en)// Register the locale globally




const SearchEntryProduct = () => {
  const [range, setRange] = React.useState({ startDate: undefined, endDate: undefined });
  const [open, setOpen] = React.useState(false);
  const [outletList, setOutletList] = React.useState([]);
  const [categoryList, setCategoryList] = React.useState([]);
  const [supplierList, setSupplierList] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const navigation = useNavigation()
  const formatDate = (date: Date | undefined) => (date ? format(date, 'dd/MM/yyyy') : '');
  const formatFormDate = (date: Date | undefined) => (date ? format(date, 'yyyy-MM-dd HH:mm:ss') : '');
  const user = useSelector((state) => state?.userInfo)



  let searchReport = useRef({
    start: '',
    end: '',
    keyward: '',
    category: '',
    marchand: '',
    location:  '',
    pageno: 1,
    page_size: 20000,
  })
  // //console.log(searchReport.current)
// user?.profile?.branch?.is_outlet ? user?.profile?.branch.id :

  // Function to format date in dd/mm/yyyy

  const onDismiss = () => {
    setOpen(false);
  };

  const onConfirm = ({ startDate, endDate }) => {
    setOpen(false);
    // //console.log({ startDate: formatFormDate(startDate), endDate: formatFormDate(endDate) });
    searchReport.current.start = formatFormDate(startDate)
    searchReport.current.end = formatFormDate(endDate)
    setRange({ startDate, endDate });
    // setValue('date', { startDate: formatFormDate(startDate), endDate: formatFormDate(endDate) })
  }
    ;

  useEffect(() => {
    getAllLocationsPlain()
      .then(result => {
        if (result !== undefined) {
          // //console.log('hi')
          // //console.log(result)
          setOutletList(result)

        }

      })
    getAllCategory()
      .then(result => {
        if (result !== undefined) {
          // //console.log(result)
          setCategoryList(result)
        }
      })
      getAllContactMerchandiser()
      .then(result=>{
        // //console.log(result)
        setSupplierList(result)
      })
  }, [])


  const Outlets = [
    { label: 'All', value: '' },
    ...outletList?.map((outlet) =>
      ({ label: `${outlet?.name}`, value: outlet?.id })
    )
  ];
  const Suppliers = [
    { label: 'All', value: '' },
    ...supplierList?.map((supplier) =>
      ({ label: `${supplier?.name}`, value: supplier?.id })
    )
  ];
  const Categories = [

    ...categoryList?.map((category) =>
      ({ label: `${category?.title}`, value: category?.id })
      // <List.Accordion style={{ width: '100%' }} title='choose category' >
      //   {category.children.length==0 ?( { label: `${category?.title}`, value: category?.id }):<List.Item className='w-full' title={category?.title} /> }

      // </List.Accordion>
    )
  ];

  const handleSearch = () => {
    setLoading(true)
    if(searchReport?.current.start !="" ||searchReport?.current.end !=""||searchReport?.current.keyward !="" ){
      console.log(typeof(searchReport.current.keyward))
      getFilteredEntry({ productEntryReport: searchReport.current })
      .then(result => {
        if (result !== undefined) {
          setLoading(false)
          //console.log(result?.results?.length)
          navigation.navigate('searched_product_entry_report', { searchedReport: result, searchReport: searchReport.current })
        }
      })
    }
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


            {/* Date */}
            <View className='mb-4'>
              <View className='flex flex-col justify-center items-start gap-2 mb-1'>
                <Text>Date:</Text>

                <TextInput
                  onPress={() => {
                    setOpen(true)
                  }}
                  placeholder='Pick range'
                  className='bg-white w-full p-3 rounded-sm'
                  onChangeText={(dateRange) => {
                    // //console.log(format(dateRange, 'yyyy-MM-dd HH:mm:ss'))
                    searchReport.current.start = formatFormDate(dateRange?.startDate)
                    searchReport.current.end = formatFormDate(dateRange?.endDate)
                  }}

                  value={range.startDate && range.endDate ? `${formatDate(range.startDate)} - ${formatDate(range.endDate)}` : ''}
                />

              </View>

            </View>

            {/* Status */}
            {/* <View className='mb-4'>
              <View className='flex flex-col justify-center items-start gap-2 mb-1'>
                <Text>Category:</Text>

                <Dropdown
                  style={{ width: '100%', backgroundColor: '#fafafa', padding: 10 }}
                  data={Categories}
                  maxHeight={300}
                  labelField="label"
                  valueField="value"
                  searchPlaceholder="Search..."
                  onChange={(text) => searchReport.current.category = text.value}
                  value={searchReport.current.category}

                />




              </View>

            </View> */}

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
            {/* Supplier */}
            {/* <View className='mb-4'>
              <View className='flex flex-col justify-center items-start gap-2 mb-1'>
                <Text>Supplier:</Text>

                <Dropdown
                  style={{ width: '100%', backgroundColor: '#fafafa', padding: 10 }}
                  data={Suppliers}
                  maxHeight={300}
                  labelField="label"
                  valueField="value"
                  searchPlaceholder="Search..."
                  onChange={(text) => searchReport.current.marchand = text.value}
                  value={searchReport.current.marchand}

                />

              </View>

            </View> */}

            {/* Search Button */}
            <TouchableOpacity >
              <Button title="Search" onPress={handleSearch} />
            </TouchableOpacity>
            {/* <Button title='move' onPress={()=>navigation.navigate('indicator')}/> */}
          </View>

          {/* DatePicker Modal */}
          {open && (
            <DatePickerModal
              locale="en"
              mode="range"
              visible={open}
              onDismiss={onDismiss}
              onConfirm={onConfirm}
              startDate={(range.startDate)}
              endDate={range.endDate}

            />


          )}
          {loading && (<CustomLoader visible={loading} />)}
        </View>
      </ScrollView>

    </KeyboardAvoidingView>
  );
};

export default SearchEntryProduct;
