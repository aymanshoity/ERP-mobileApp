import React, { useState, useEffect, useRef } from "react";
import { View, Text, Button, StyleSheet, Image, TouchableOpacity } from "react-native";
import { Camera, CameraView, useCameraPermissions } from "expo-camera";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import { getProductSearchResultforsales } from "@/actions/productDetails";
import CustomScanner from "@/components/CustomScanner";
import { Ionicons } from '@expo/vector-icons';
import { getBarcodeScannedData } from "@/actions/barcodeActions";

const Stack = createNativeStackNavigator();
const ScanBarcode: React.FC = () => {
   const [permission, requestPermission] = useCameraPermissions()
   const [loading, setLoading] = React.useState(false);
   const navigation = useNavigation()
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
      <View className="flex-1 items-center justify-center gap-5 bg-black opacity-60">
        
         {/* <Text className="text-white font-bold text-3xl text-center mb-2">Scan Barcode</Text> */}
         {!permission?.granted && <Button title="Allow Camera" onPress={requestPermission} />}
         {permission?.granted && <CameraView
            style={{ width: '100%', height: '100%', backgroundColor: "rgba(0,0,0,0.6)", }}
            facing="back"
            barcodeScannerSettings={{ barcodeTypes: ["code128", "ean13", "upcA"] }}
            onBarcodeScanned={(data) => {
               // console.log('data', data)
               if (data?.data) {
                  getBarcodeScannedData({ barcode: data?.data })
                     .then(result => {
                        if (result !== undefined) {
                           setLoading(false)
                           navigation.navigate('scanned_product', { searchedReport: result,})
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