import { View, Text, TouchableOpacity, TextInput, Button, KeyboardAvoidingView, ScrollView, Platform } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { DatePickerModal, registerTranslation, en } from 'react-native-paper-dates';
import { format } from 'date-fns';
import { Dropdown } from 'react-native-element-dropdown';
import { useSelector } from 'react-redux';
import { getAllLocationsPlain } from '@/actions/warehouseActions';
import { getSalesReportP } from '@/actions/reportActions';
import CustomLoader from '@/components/CustomLoader';
import { useNavigation } from '@react-navigation/native';
registerTranslation('en', en)// Register the locale globally

type FormData = {
  keyword: string;
  date: {
    startDate: string | null;
    endDate: string | null;
  };
  status: string;
  outlet: any;
};
type salesReport = {
  keyword: string;
  startDate: string | undefined;
  endDate: string | undefined;
  status: string;
  outlet: any;
};

const SearchSales = () => {
  const [range, setRange] = React.useState({ startDate: undefined, endDate: undefined });
  const [open, setOpen] = React.useState(false);
  const [outletList, setOutletList] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const navigation = useNavigation()
  const formatDate = (date: Date | undefined) => (date ? format(date, 'dd/MM/yyyy') : '');
  const formatFormDate = (date: Date | undefined) => (date ? format(date, 'yyyy-MM-dd HH:mm:ss') : '');
  const user = useSelector((state) => state?.userInfo)
  let searchReport = useRef({
    start: '',
    end: '',
    keyward: ' ',
    status: '',
    location: user?.profile?.branch?.is_outlet ? user?.profile?.branch.id : '',
    pageno: 1,
    page_size: 10
  })
   //console.log(searchReport.current)


  // Function to format date in dd/mm/yyyy

  const onDismiss = () => {
    setOpen(false);
  };

  const onConfirm = ({ startDate, endDate }) => {
    setOpen(false);
     //console.log({ startDate: formatFormDate(startDate), endDate: formatFormDate(endDate) });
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
           //console.log('hi')
           //console.log(result)
          setOutletList(result)
        }

      })
  }, [])

  const Status = [
    { label: 'All', value: '' },
    { label: 'Pending', value: 'Pending' },
    { label: 'Factory received', value: 'Factory Received' },
    { label: 'Outlet received', value: 'Outlet Received' },
    { label: 'Ready', value: 'Ready' },
    { label: 'Picked by courier', value: 'Picked by Courier' },
    { label: 'Delivered', value: 'Delivered' },
    { label: 'Paid', value: 'Paid' },
    { label: 'Booked', value: 'Booked' },
    { label: 'Exchanged', value: 'Exchanged' },
    { label: 'Cancelled', value: 'Cancelled' },
  ];
  const Outlets = [
    { label: 'All', value: '' },
    ...outletList?.map((outlet) =>
      ({ label: `${outlet?.name}`, value: outlet?.id })
    )
  ];

  const handleSearch = () => {
    setLoading(true)
    getSalesReportP({ salesReport: searchReport.current })
      .then(result => {
        if (result !== undefined) {
          setLoading(false)
          // //console.log(result)
          navigation.navigate('searched_sale_report', { searchedReport: result, searchReport: searchReport.current })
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
            <View className='mb-4'>
              <View className='flex flex-col justify-center items-start gap-2 mb-1'>
                <Text>Status:</Text>

                <Dropdown
                  style={{ width: '100%', backgroundColor: '#fafafa', padding: 10 }}
                  data={Status}
                  maxHeight={300}
                  labelField="label"
                  valueField="value"
                  searchPlaceholder="Search..."
                  onChange={(text) => searchReport.current.status = text.value}
                  value={searchReport.current.status}



                />

              </View>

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
            <TouchableOpacity className='mb-4'>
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

export default SearchSales;
