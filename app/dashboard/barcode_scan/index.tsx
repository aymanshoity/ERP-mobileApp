import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React, { useState, useEffect } from "react";
import { View, Text, Button, StyleSheet, TouchableOpacity } from "react-native";
import ScanBarcode from "./_components/ScanBarcode";
import ScannedProduct from "./_components/ScannedProduct";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

const Stack = createNativeStackNavigator();
const BarcodeScan:React.FC = () => {
 
  
  return (
    <Stack.Navigator initialRouteName='scan' screenOptions={{
      headerStyle: {backgroundColor: '#e4e4e7'},
      contentStyle:{backgroundColor: '#fafafa' },
      headerTitleStyle: {color: '#000000' },
      headerTitleAlign: 'center'}} >
      <Stack.Screen name="scan" component={ScanBarcode}  options={{ headerShown: false }}/>
      <Stack.Screen name="scanned_product" component={ScannedProduct}  options={{ headerTitle:'Products in Stock' 
        ,headerTransparent:true}}/>
        
    </Stack.Navigator>
  )
}


export default BarcodeScan