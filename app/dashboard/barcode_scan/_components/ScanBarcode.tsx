import React, { useState, useEffect, useRef } from "react";
import { View, Text, Button, StyleSheet, Image, TouchableOpacity } from "react-native";
import { Camera, CameraView, useCameraPermissions } from "expo-camera";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import { getProductSearchResultforsales } from "@/actions/productDetails";
import CustomScanner from "@/components/CustomScanner";
import { Ionicons } from '@expo/vector-icons';

const Stack = createNativeStackNavigator();
const ScanBarcode: React.FC = () => {
   const [permission, requestPermission] = useCameraPermissions()
   const [loading, setLoading] = React.useState(false);
   const navigation = useNavigation()
   let searchReport = useRef({
      keyward: '',
      location: '',
      pageno: 1,
      page_size: 10
   })
   useEffect(() => {
      if (!permission?.granted) {
         requestPermission()
      }
   }, [permission])
   if (!permission) {
      return <Text>Requesting camera permission...</Text>;
   }

   //console.log(permission?.granted)

   return (
      <View className="flex-1 items-center justify-center gap-5 bg-black">
        
         <Text className="text-white font-bold text-3xl text-center">Scan Barcode</Text>
         {!permission?.granted && <Button title="Allow Camera" onPress={requestPermission} />}
         {permission?.granted && <CameraView
            style={{ width: 250, height: 200 }}
            facing="back"
            barcodeScannerSettings={{ barcodeTypes: ["code128", "ean13", "upcA"] }}
            onBarcodeScanned={(data) => {
               //console.log('data', data?.data)
               if (data?.data) {
                  searchReport.current.keyward = data?.data
                  //console.log(searchReport.current)
                  getProductSearchResultforsales({ stockReport: searchReport.current })
                     .then(result => {
                        if (result !== undefined) {
                           setLoading(false)
                           // //console.log(result)
                           navigation.navigate('scanned_product', { searchedReport: result, searchReport: searchReport.current })
                        }
                     })
               }
            }}

         />}
         {permission?.granted &&
            <CustomScanner visible={true} />}
         {/* {permission?.granted && 
         <Image style={{ height: '180', width: '180',position:'absolute' ,top:'35%' }} 
         contentFit="none"
         source={require('../../../../assets/images/scan.png')} /> } */}
      </View>
   )
}


export default ScanBarcode