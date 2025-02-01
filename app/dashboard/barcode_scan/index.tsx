import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React, { useState, useEffect } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import ScanBarcode from "./_components/ScanBarcode";
import ScannedProduct from "./_components/ScannedProduct";

const Stack = createNativeStackNavigator();
const BarcodeScan:React.FC = () => {
 
  
  return (
    <Stack.Navigator initialRouteName='scan' screenOptions={{
      headerStyle: {backgroundColor: '#e4e4e7'},
      contentStyle:{backgroundColor: '#fafafa' },
      headerTitleStyle: {color: '#00000' },
      headerTitleAlign: 'center'}} >
      <Stack.Screen name="scan" component={ScanBarcode}  options={{ headerShown: false }}/>
      <Stack.Screen name="scanned_product" component={ScannedProduct}  options={{ headerTitle:'Scanned Product' }}/>
    </Stack.Navigator>
  )
}


export default BarcodeScan