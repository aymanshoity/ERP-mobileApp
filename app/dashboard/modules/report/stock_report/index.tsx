import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SearchStocks from './_components/SearchStock';
import SearchedStockReport from './_components/SearchedStockReport';
const Stack = createNativeStackNavigator();
const StockReport = () => {
  return (
    <Stack.Navigator initialRouteName='search_stock' screenOptions={{
      headerShown: false}} >
      <Stack.Screen name="search_stock" component={SearchStocks} />
      <Stack.Screen name="searched_stock_report" component={SearchedStockReport} />

    </Stack.Navigator>
  )
}

export default StockReport