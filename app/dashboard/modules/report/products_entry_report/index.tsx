import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SearchEntryProduct from './_components/SearchEntryProducts';
import SearchedProductEntryReport from './_components/SearchedProductEntryReport';

const Stack = createNativeStackNavigator();
const ProductEntryReport = () => {
  return (
    <Stack.Navigator initialRouteName='search_entry' screenOptions={{
      headerShown: false}} >
      <Stack.Screen name="search_entry" component={SearchEntryProduct} />
      <Stack.Screen name="searched_product_entry_report" component={SearchedProductEntryReport} />

    </Stack.Navigator>
  )
}

export default ProductEntryReport