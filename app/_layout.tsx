import { View ,Text, Image,SafeAreaView} from "react-native";
import '../global.css'
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from "react";
import { router, Slot } from "expo-router";
import {Provider, useSelector} from 'react-redux'
import {persistor, RootState, userStore} from '../redux/store/store'
import AuthNavigation from "@/components/AuthNavigation";
import { PersistGate } from "redux-persist/integration/react";
import { ActivityIndicator } from "react-native";
import { PaperProvider } from 'react-native-paper';
// Keep the splash screen visible while 
// we fetch resources



export default function RootLayout() {
 
  const [isSplashScreenVisible,setSplashScreenVisible]=useState(true)
  useEffect(()=>{
    const showSplashScreen=async()=>{
      await SplashScreen.preventAutoHideAsync()
      
      setTimeout(async()=>{
        setSplashScreenVisible(false)
        await SplashScreen.hideAsync()
        
         
      },3000)
    }
    showSplashScreen()
    
  },[])

  if (isSplashScreenVisible) {
    // Render the splash screen manually
    return (
      <SafeAreaView className="flex-1 justify-center items-center bg-[#fafafa]">
        <Image className="w-full h-full"
          source={require("../assets/images/lifestyle_erp_splashImage.png")}
          resizeMode="center"
          
        />
      </SafeAreaView>
    );
  }
   
  return (
    <Provider store={userStore}>  
    <PersistGate loading={<ActivityIndicator size="large" color="#0000ff" />} persistor={persistor}>
    <PaperProvider>
    <AuthNavigation/>
    </PaperProvider>
   
    </PersistGate>
     
    </Provider>
  );
}


