import { View, Text, TouchableOpacity, TextInput, Button, KeyboardAvoidingView, ScrollView, Platform } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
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
  const { handleSubmit, control, reset, formState: { errors }, setValue } = useForm<FormData>();
  const [range, setRange] = React.useState({ startDate: undefined, endDate: undefined });
  const [open, setOpen] = React.useState(false);
  const [outletList, setOutletList] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
 const navigation=useNavigation()
  const formatDate = (date: Date | undefined) => (date ? format(date, 'dd/MM/yyyy') : '');
  const user = useSelector((state) => state?.userInfo)
  // console.log(user?.token)
  // console.log(user?.Protected)
  const searchReport = useRef({
    start: '',
    end: '',
    keyward: '',
    status: '',
    location: user?.profile?.branch?.is_outlet ? user?.profile?.branch.id : '',
    pageno: 1,
    page_size: 10
  })
  // Function to format date in dd/mm/yyyy

  const onDismiss = () => {
    setOpen(false);
  };

  const onConfirm = ({ startDate, endDate }) => {
    setOpen(false);
    console.log({ startDate, endDate });
    setRange({ startDate, endDate });
    setValue('date', { startDate, endDate })
  }
    ;

  useEffect(() => {
    getAllLocationsPlain()
      .then(result => {
        if (result !== undefined) {
          // console.log('hi')
          // console.log(result)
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

  const onSubmit = (data: FormData) => {
    setLoading(true)
    searchReport.current = {
      ...searchReport.current,
      start: data.date?.startDate || '',
      end: data.date?.endDate || '',
      keyward: data.keyword || '',
      status: data.status || '',
      location: data.outlet || '',
    };
    // setTimeout(() =>{ 
    //   setLoading(false)}, 3000);
    // console.log(data)
    // console.log(searchReport.current)
    getSalesReportP({salesReport:searchReport.current})
      .then(result => {
        setLoading(false)
        // console.log(result)
        navigation.navigate('searched_sale_report',{searchedReport:result})
      })
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView keyboardShouldPersistTaps='handled' className='bg-white h-full p-5 mb-28'>

        <Text className='text-center mb-8 text-xl text- font-semibold'>Search Sales Report</Text>
        <View className=' bg-zinc-100 p-5 '>
          {/* Keyword */}
          <View className='mb-4'>
            <View className='flex flex-col justify-center items-start gap-2 mb-1'>
              <Text>Keyword:</Text>
              <Controller
                control={control}
                name="keyword"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    placeholder='Enter your keyword'
                    className='bg-white w-full p-3 rounded-sm'
                    onChangeText={onChange}
                    onBlur={onBlur}
                    value={value}
                  />
                )}
              />
            </View>
            {errors.keyword && <Text className='text-red-400 text-right'>{errors.keyword.message}</Text>}
          </View>

          {/* Date */}
          <View className='mb-4'>
            <View className='flex flex-col justify-center items-start gap-2 mb-1'>
              <Text>Date:</Text>
              <Controller
                control={control}
                name="date"
                render={({ field: { onChange, onBlur } }) => (
                  <TextInput
                    onPress={() => {
                      setOpen(true)
                    }}
                    placeholder='Pick range'
                    className='bg-white w-full p-3 rounded-sm'
                    onChangeText={(dateRange) => {
                      console.log(dateRange)
                      onChange(dateRange)
                    }}
                    onBlur={onBlur}
                    value={range.startDate && range.endDate ? `${formatDate(range.startDate)} - ${formatDate(range.endDate)}` : ''}
                  />
                )}
              />
            </View>
            {errors.date && <Text className='text-red-400 text-right'>{errors.date.message}</Text>}
          </View>

          {/* Status */}
          <View className='mb-4'>
            <View className='flex flex-col justify-center items-start gap-2 mb-1'>
              <Text>Status:</Text>
              <Controller
                control={control}
                name="status"
                render={({ field: { onChange, value } }) => (

                  <Dropdown
                    style={{ width: '100%', backgroundColor: '#fafafa', padding: 10 }}
                    data={Status}
                    maxHeight={300}
                    labelField="label"
                    valueField="value"
                    searchPlaceholder="Search..."
                    value={value}
                    onChange={(text) => onChange(text.value)}


                  />

                )}
              />
            </View>
            {errors.status && <Text className='text-red-400 text-right'>{errors.status.message}</Text>}
          </View>

          {/* Outlet */}
          <View className='mb-4'>
            <View className='flex flex-col justify-center items-start gap-2 mb-1'>
              <Text>Outlet:</Text>
              <Controller
                control={control}
                name="outlet"
                render={({ field: { onChange, value } }) => (
                  <Dropdown
                    style={{ width: '100%', backgroundColor: '#fafafa', padding: 10 }}
                    data={Outlets}
                    maxHeight={300}
                    labelField="label"
                    valueField="value"
                    searchPlaceholder="Search..."
                    value={value}
                    onChange={(text) => onChange(text.value)}

                  />
                )}
              />
            </View>
            {errors.outlet && <Text className='text-red-400 text-right'>{errors.outlet.message}</Text>}
          </View>

          {/* Search Button */}
          <TouchableOpacity className='mb-4'>
            <Button title="Search" onPress={handleSubmit(onSubmit)} />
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
            startDate={range.startDate}
            endDate={range.endDate}

          />
          
         
        )}
      {loading && (<CustomLoader visible={loading} />)}
     
      </ScrollView>
      
    </KeyboardAvoidingView>
  );
};

export default SearchSales;
