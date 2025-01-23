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

const SearchStocks = () => {
  const { handleSubmit, control, reset, formState: { errors }, setValue } = useForm<FormData>();
  const [range, setRange] = React.useState({ startDate: undefined, endDate: undefined });
  const [open, setOpen] = React.useState(false);
  const [outletList, setOutletList] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
 const navigation=useNavigation()
  const formatDate = (date: Date | undefined) => (date ? format(date, 'dd/MM/yyyy') : '');
  const formatFormDate = (date: Date | undefined) => (date ? format(date, 'yyyy-MM-dd HH:mm:ss') : '');
  const user = useSelector((state) => state?.userInfo)
  const searchReport = useRef({
    keyward: '',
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
    console.log({ startDate:formatFormDate(startDate), endDate:formatFormDate(endDate) });
    setRange({ startDate, endDate });
    setValue('date', { startDate:formatFormDate(startDate), endDate:formatFormDate(endDate) })
  }
    ;

  useEffect(() => {
    getAllLocationsPlain()
      .then(result => {
        if (result !== undefined) {
          // console.log('hi')
           console.log(result)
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

  const onSubmit = (data: FormData) => {
    setLoading(true)
    searchReport.current = {
      ...searchReport.current,
      keyward: data.keyword || '',
      location: data.outlet || '',
    };
   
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

        <Text className='text-center mb-8 text-xl text- font-semibold'>Search Stock Report</Text>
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
       
      {loading && (<CustomLoader visible={loading} />)}
     
      </ScrollView>
      
    </KeyboardAvoidingView>
  );
};

export default SearchStocks;
