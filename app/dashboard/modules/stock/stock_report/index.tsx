
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';


import SearchStock from './_components/SearchStock';
import SearchedCurrentStock from './_components/SearchedStockReport';
const Stack = createNativeStackNavigator();
const CurrentStock = () => {
  return (
    <Stack.Navigator initialRouteName='search_stock' screenOptions={{
      headerShown: false}} >
      <Stack.Screen name="search_stock" component={SearchStock} />
      <Stack.Screen name="searched_current_stock" component={SearchedCurrentStock} />

    </Stack.Navigator>
  )
}

export default CurrentStock