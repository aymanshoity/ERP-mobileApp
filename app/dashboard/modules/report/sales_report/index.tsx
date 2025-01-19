import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SearchSales from './_components/SearchSales';
import SearchedSaleReport from './_components/SearchedSaleReport';
import CustomLoader from './_components/CustomLoader';

const Stack = createNativeStackNavigator();
const SalesReport = () => {
  return (
    <Stack.Navigator initialRouteName='search_sale' screenOptions={{
      headerShown: false}} >
      <Stack.Screen name="search_sale" component={SearchSales} />
      <Stack.Screen name="searched_sale_report" component={SearchedSaleReport} />
      {/* <Stack.Screen name="indicator" component={CustomLoader} /> */}

    </Stack.Navigator>
  )
}

export default SalesReport