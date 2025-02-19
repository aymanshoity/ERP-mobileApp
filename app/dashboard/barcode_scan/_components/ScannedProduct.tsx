import {
  View, Text, FlatList, TouchableOpacity, Animated, ScrollView,Image,Dimensions
  
} from 'react-native';
// import { Image } from 'expo-image';
import React, { useRef } from 'react';
import { getProductSearchResultforsales } from '@/actions/productDetails';
import Slider from './ImageSlider';

interface SearchedStockReportProps {
  route: {
    params: {
      searchedReport?: { results?: any[] }; // Ensure it's optional
      searchReport?: { pageno?: number; page_size?: number };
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
    "author_url": "https://unsplash.com/@alejandroescamilla",
    "post_url": "https://thumbs.dreamstime.com/b/environment-earth-day-hands-trees-growing-seedlings-bokeh-green-background-female-hand-holding-tree-nature-field-gra-130247647.jpg"
  },
  {
    "format": "jpeg",
    "width": 5616,
    "height": 3744,
    "filename": "0004_y83Je1OC6Wc.jpeg",
    "id": 4,
    "author": "Alejandro Escamilla",
    "author_url": "https://unsplash.com/@alejandroescamilla",
    "post_url": "https://thumbs.dreamstime.com/b/environment-earth-day-hands-trees-growing-seedlings-bokeh-green-background-female-hand-holding-tree-nature-field-gra-130247647.jpg"
  },


  {
    "format": "jpeg",
    "width": 2509,
    "height": 1673,
    "filename": "0650__6xC5v5fLpU.jpeg",
    "id": 650,
    "author": "Lou Levit",
    "author_url": "https://unsplash.com/@loulevit",
    "post_url": "https://thumbs.dreamstime.com/b/environment-earth-day-hands-trees-growing-seedlings-bokeh-green-background-female-hand-holding-tree-nature-field-gra-130247647.jpg"
  },
  {
    "format": "jpeg",
    "width": 2511,
    "height": 1671,
    "filename": "0651_fnxkPIs_5QA.jpeg",
    "id": 651,
    "author": "James Pritchett",
    "author_url": "https://unsplash.com/@thehungryjpeg",
    "post_url": "https://thumbs.dreamstime.com/b/environment-earth-day-hands-trees-growing-seedlings-bokeh-green-background-female-hand-holding-tree-nature-field-gra-130247647.jpg"
  },
  {
    "format": "jpeg",
    "width": 2509,
    "height": 1673,
    "filename": "0652_RlYsCMbF6EI.jpeg",
    "id": 652,
    "author": "Grzegorz Mleczek",
    "author_url": "https://unsplash.com/@noctous_",
    "post_url": "https://thumbs.dreamstime.com/b/environment-earth-day-hands-trees-growing-seedlings-bokeh-green-background-female-hand-holding-tree-nature-field-gra-130247647.jpg"
  },
  {
    "format": "jpeg",
    "width": 2509,
    "height": 1673,
    "filename": "0653_eyJdbBIk7lA.jpeg",
    "id": 653,
    "author": "Joseph Barrientos",
    "author_url": "https://unsplash.com/@thata7guy",
    "post_url": "https://thumbs.dreamstime.com/b/environment-earth-day-hands-trees-growing-seedlings-bokeh-green-background-female-hand-holding-tree-nature-field-gra-130247647.jpg"
  },


]

const ScannedProduct = ({ route }: SearchedStockReportProps) => {
  const { searchedReport = {} } = route.params || {};
  const { searchReport = {} } = route.params || {};

  //console.log('Scanned Product Data:', searchedReport);
  // //console.log ('imageData:', imageData);

  const [stockData, setStockData] = React.useState(searchedReport.results || []);

  const screenWidth = Dimensions.get("window").width;

  return (

    <View className="text-[#635757]">

      {/* <Slider/> */}

      <FlatList
        data={imageData}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item?.id}
        renderItem={({ item }) => {
          return (
            <Image
            source={{ uri: item?.post_url }}
            style={{flex:1,justifyContent:'center',alignItems:'center' ,height:450, width:screenWidth,}}
            onError={(error)=>console.log(error)}
          />

          )
        }
        }
        pagingEnabled
        bounces={false}
      />
      <FlatList className='mt-5'
        nestedScrollEnabled
        showsVerticalScrollIndicator
        data={stockData}
        keyExtractor={(item) => item?.id}
        renderItem={({ item }) => (

          <TouchableOpacity className='p-5'>
            {/* <View className='flex flex-row justify-between items-center'><Text className='text-lg font-semibold'>{item?.title}</Text><Text className='font-semibold'>Qty. {item?.quantity}</Text></View>
            <View className='flex flex-row justify-between items-center'><Text className=''>{item?.category}</Text><Text className='font-semibold text-green-500'>{item?.Warehouse_name}</Text></View>
            <View className='flex flex-row justify-between items-center'><Text className=''>{item?.Attribute_details}</Text><Text className=''>{item?.selling_price}</Text></View> */}
            <View className='flex flex-row justify-between items-center'><Text className='text-3xl font-semibold'>{item?.title}</Text><Text className='text-xl font-semibold'>Qty. {item?.quantity}</Text></View>
            <View className='flex flex-row  justify-between items-baseline'><Text className='font-semibold text-2xl '>{item?.parent_category} / <Text className='text-xl font-semibold'>{item?.category}</Text></Text><Text className='text-xl font-semibold'>{item?.selling_price} BDT.</Text></View>
            <View className='flex flex-row  items-center'><Text className='font-semibold text-xl text-green-500'>{item?.Warehouse_name}</Text></View>
            <View className='flex flex-row justify-between items-center'><Text className='text-xl'>Size: {item?.Attribute_details}</Text></View>

          </TouchableOpacity>
        )}

      />
    </View>

  );
};

export default ScannedProduct;
