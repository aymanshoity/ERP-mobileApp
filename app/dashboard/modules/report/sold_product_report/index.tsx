
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SearchProducts from './_components/SearchProduct';
import SearchedSoldProductReport from './_components/SearchedSoldProductReport';

const Stack = createNativeStackNavigator();
const SoldProductsReport = () => {

  return (
    <Stack.Navigator initialRouteName='search_product' screenOptions={{
      headerShown: false}} >
      <Stack.Screen name="search_product" component={SearchProducts} />
      <Stack.Screen name="searched_sold_product_report" component={SearchedSoldProductReport} />

    </Stack.Navigator>
  )
}

export default SoldProductsReport