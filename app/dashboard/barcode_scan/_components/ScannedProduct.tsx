import {
  View, Text, FlatList, TouchableOpacity, Animated, ScrollView, Image, Dimensions

} from 'react-native';
// import { Image } from 'expo-image';
import React, { useRef } from 'react';
import { getProductSearchResultforsales } from '@/actions/productDetails';
import Slider from './ImageSlider';

interface SearchedStockReportProps {
  route: {
    params: {
      searchedReport?: { results?: any[] }; // Ensure it's optional
    };
  };
}
const imageData = [
  {
    "format": "jpeg",
    "width": 5616,
    "height": 3744,
    "filename": "0000_yC-Yzbqy7PY.jpeg",
    "id": 0,
    "author": "Alejandro Escamilla",
    "local_url": require('../../../../assets/images/sample-images/bag.png'),
    "author_url": "https://unsplash.com/@alejandroescamilla",
    "post_url": "https://thumbs.dreamstime.com/b/environment-earth-day-hands-trees-growing-seedlings-bokeh-green-background-female-hand-holding-tree-nature-field-gra-130247647.jpg"
  },
  {
    "format": "jpeg",
    "width": 5616,
    "height": 3744,
    "filename": "0001_LNRyGwIJr5c.jpeg",
    "id": 1,
    "author": "Alejandro Escamilla",
    "local_url": require('../../../../assets/images/sample-images/model.png'),
    "author_url": "https://unsplash.com/@alejandroescamilla",
    "post_url": "https://thumbs.dreamstime.com/b/environment-earth-day-hands-trees-growing-seedlings-bokeh-green-background-female-hand-holding-tree-nature-field-gra-130247647.jpg"
  },
  {
    "format": "jpeg",
    "width": 5616,
    "height": 3744,
    "filename": "0002_N7XodRrbzS0.jpeg",
    "id": 2,
    "author": "Alejandro Escamilla",
    "local_url": require('../../../../assets/images/sample-images/electronic.png'),
    "author_url": "https://unsplash.com/@alejandroescamilla",
    "post_url": "https://thumbs.dreamstime.com/b/environment-earth-day-hands-trees-growing-seedlings-bokeh-green-background-female-hand-holding-tree-nature-field-gra-130247647.jpg"
  },
  {
    "format": "jpeg",
    "width": 5616,
    "height": 3744,
    "filename": "0003_Dl6jeyfihLk.jpeg",
    "id": 3,
    "author": "Alejandro Escamilla",
    "local_url": require('../../../../assets/images/sample-images/shirt.png'),
    "author_url": "https://unsplash.com/@alejandroescamilla",
    "post_url": "https://thumbs.dreamstime.com/b/environment-earth-day-hands-trees-growing-seedlings-bokeh-green-background-female-hand-holding-tree-nature-field-gra-130247647.jpg"
  },




]

const ScannedProduct = ({ route }: SearchedStockReportProps) => {
  const { searchedReport = {} } = route.params || {};

  console.log('Scanned Product Data:', searchedReport);
  // //console.log ('imageData:', imageData);

  const [stockData, setStockData] = React.useState(searchedReport.results || []);

  const screenWidth = Dimensions.get("window").width;

  return (

    <View className="text-[#635757] h-full pb-[250px]">

      {/* <Slider/> */}

      {/* <FlatList
        data={imageData}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item?.id}
        renderItem={({ item }) => {
          return (
            <Image className=''
              source={item?.local_url}
              // source={{ uri: item?.post_url }}
              style={{ flex: 1, justifyContent: 'center', alignItems: 'center', height: 450, width: screenWidth, }}
              onError={(error) => console.log(error)}
            />

          )
        }
        }
        pagingEnabled
        bounces={false}
      /> */}
      <FlatList className='my-20  h-fit'
        nestedScrollEnabled
        showsVerticalScrollIndicator
        data={stockData}
        keyExtractor={(item) => item?.id}
        renderItem={({ item }) => {
          if (item?.quantity > 0) {
            return <TouchableOpacity className='bg-zinc-200 border-b border-zinc-400 w-full  p-5'>
              <View className='flex flex-row justify-between items-center'><Text className=' font-bold'>{item?.title}</Text><Text className=' font-semibold'>Qty. {item?.quantity}</Text></View>
              <View className='flex flex-row  justify-between items-baseline'><Text className='font-semibold  '>{item?.parent_category} / <Text className='text-lg font-semibold'>{item?.category}</Text></Text><Text className=' font-semibold'>{item?.selling_price} BDT.</Text></View>
              <View className='flex flex-row  items-center'><Text className='font-semibold  text-red-500'>{item?.Warehouse_name}</Text></View>
              <View className='flex flex-row justify-between items-center'><Text className=''>Size: {item?.Attribute_details}</Text></View>

            </TouchableOpacity>
          }
        }}

      />
    </View>

  );
};

export default ScannedProduct;
