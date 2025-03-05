import { View, Text, TouchableOpacity, TextInput, Button, KeyboardAvoidingView, ScrollView, Platform } from 'react-native';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Dropdown } from 'react-native-element-dropdown';
import { TreeView, type TreeNode, type TreeViewRef } from "react-native-tree-multi-select";
import { useSelector } from 'react-redux';
import { getAllLocationsPlain, getAllTransferLocation } from '@/actions/warehouseActions';
import CustomLoader from '@/components/CustomLoader';
import { useNavigation } from '@react-navigation/native';
import { getProductSearchResultforsales } from '@/actions/productDetails';
import { getAllCategory } from '@/actions/categoryActions';
import { Checkbox } from 'react-native-paper';
import Tree from '@/components/Tree';

const formatTreeData = (categories) => {
  return categories.map((category) => ({
    id: category.id.toString(),
    name: category.name,
    children: category.children && Array.isArray(category.children)
      ? formatTreeData(category.children) // Recursively format children
      : [], // Always return an array for consistency
  }));
};

const SearchStock = () => {
  const [outletList, setOutletList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [reload, setReload] = useState(false);
  const [categoryList, setCategoryList] = useState([]);
  const navigation = useNavigation();
  const user = useSelector((state) => state?.userInfo);
  let searchReport = useRef({
    keyward: '',
    location: '',
    category: '',
    pageno: 1,
    page_size: 10
  });

  useEffect(() => {
    getAllTransferLocation().then(result => {
      if (result !== undefined) {
        setOutletList(result)
      };
    });

    getAllCategory().then(result => {
      if (result !== undefined) {
        return setCategoryList(result)
      };

    });
  }, [reload]);

  const formattedData = formatTreeData(categoryList);

 
  const Outlets = [
    { label: 'All', value: '' },
    ...outletList?.map((outlet) => ({ label: outlet?.name, value: outlet?.id }))
  ];
  const Categories = [
    { label: 'All', value: '' },
    ...categoryList?.map((category) => ({ label: category?.name, value: category?.id }))
  ];

  const handleSearch = () => {
    setLoading(true);
    console.log(searchReport.current);
    getProductSearchResultforsales({ stockReport: searchReport.current })
      .then(result => {
        if (result) {
          setLoading(false);
          navigation.navigate('searched_current_stock', { searchedReport: result, searchReport: searchReport.current });
        }
      });
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView keyboardShouldPersistTaps='handled' className='bg-white h-full p-5 mb-28'>
        <Text className='text-center mb-8 text-xl font-semibold'>Search Sales Report</Text>

        <View className='bg-zinc-100 p-5'>
          {/* Keyword Input */}
          <View className='mb-4'>
            <Text>Keyword:</Text>
            <TextInput
              placeholder='Enter your keyword'
              className='bg-white w-full p-3 rounded-sm'
              onChangeText={(text) => (searchReport.current.keyward = text)}
            />
          </View>

          {/* Outlet Dropdown */}
          <View className='mb-4'>
            <Text>Outlet:</Text>
            <Dropdown
              style={{ width: '100%', backgroundColor: '#fafafa', padding: 10 }}
              data={Outlets}
              maxHeight={300}
              labelField="label"
              valueField="value"
              searchPlaceholder="Search..."
              onChange={(item) => (searchReport.current.location = item.value)}
              value={searchReport.current.location}
            />
          </View>

          {/* Category TreeView */}
          <View className='mb-4'>
            <Text>Category:</Text>
            <View className='w-full bg-white'>
            <Dropdown
              style={{ width: '100%', backgroundColor: '#fafafa', padding: 10 }}
              data={Categories}
              maxHeight={300}
              labelField="label"
              valueField="value"
              searchPlaceholder="Search..."
              onChange={(item) => (searchReport.current.category = item.value)}
              value={searchReport.current.category}
            />
          </View>
          
          </View>

          {/* Search Button */}
          <TouchableOpacity className='mb-4'>
            <Button title="Search" onPress={handleSearch} />
          </TouchableOpacity>

          {/* Loader */}
          {loading && <CustomLoader visible={loading} />}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default SearchStock;
