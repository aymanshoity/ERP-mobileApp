import React, { useState, useEffect } from "react";
import { View, Text, ActivityIndicator, TouchableOpacity } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useNavigation } from "@react-navigation/native";
import { getBarcodeScannedData } from "@/actions/barcodeActions";
import { Ionicons } from "@expo/vector-icons";

const ScanBarcode: React.FC = () => {
   const [permission, requestPermission] = useCameraPermissions();
   const [loading, setLoading] = useState(false);
   const [scanned, setScanned] = useState(false);
   const navigation = useNavigation();

   useEffect(() => {
      if (!permission?.granted) {
         requestPermission();
      }
   }, [permission]);

   const handleBarCodeScanned = async ({ data }: { data: string }) => {
      if (scanned || loading) return; // Prevent duplicate scans
      setScanned(true);
      setLoading(true);

      try {
         const result = await getBarcodeScannedData({ barcode: data });
         if (result) {
            navigation.navigate("scanned_product", { searchedReport: result });
         }
      } catch (error) {
         console.error("Barcode Scan Error:", error);
      } finally {
         setLoading(false);
         setTimeout(() => setScanned(false), 2000); // Allow scanning again after delay
      }
   };

   if (!permission) {
      return <Text className="text-center text-lg mt-10">Requesting camera permission...</Text>;
   }

   return (
      <View className="flex-1 bg-black">
         {/* Camera Scanner */}
         {permission?.granted ? (
            <CameraView
               style={{ width: "100%", height: "100%" }}
               facing="back"
               barcodeScannerSettings={{ barcodeTypes: ["code128", "ean13", "upcA"] }}
               onBarcodeScanned={handleBarCodeScanned}
            >
               {/* Scanner Overlay */}
               <View className="absolute bg-black/20 h-full inset-0 flex-1 items-center justify-center">
                  <Text className="text-red-600 text-lg px-4 py-2 rounded-lg">
                     Align the barcode inside the frame
                  </Text>

                  {/* Scanner Frame */}
                  <View className="w-72 h-32 border-4 border-white rounded-lg opacity-80 mt-5" />

                  Loading Indicator
                  {loading && (
                     <ActivityIndicator size="large" color="white" className="" />
                  )}

                  {/* Back Button */}
                  <TouchableOpacity
                     className="absolute top-10 left-5 bg-black/50 p-3 rounded-full"
                     onPress={() => navigation.goBack()}
                  >
                     <Ionicons name="arrow-back" size={28} color="white" />
                  </TouchableOpacity>
               </View>
            </CameraView>
         ) : (
            <TouchableOpacity className="flex-1 items-center justify-center" onPress={requestPermission}>
               <Text className="text-white text-xl">Allow Camera</Text>
            </TouchableOpacity>
         )}
      </View>
   );
};

export default ScanBarcode;
