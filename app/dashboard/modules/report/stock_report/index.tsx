
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SearchedStockReport from './_components/SearchedStockReport';
import SearchStock from './_components/SearchStock';
const Stack = createNativeStackNavigator();
const StockReport = () => {
  return (
    <Stack.Navigator initialRouteName='search_stock' screenOptions={{
      headerShown: false}} >
      <Stack.Screen name="search_stock" component={SearchStock} />
      <Stack.Screen name="searched_stock_report" component={SearchedStockReport} />

    </Stack.Navigator>
  )
}

export default StockReport