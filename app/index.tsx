import { View, Text } from 'react-native'
import React, { useEffect } from 'react'
import '../global.css'
import AuthNavigation from "@/components/AuthNavigation";
import { usePathname } from 'expo-router';

const WelcomePage = () => {
  const path=usePathname()
 const isLoginPage=path.includes('login')
 
  return (
    <View className="flex-1 justify-center items-center bg-[#fafafa]">
     <AuthNavigation/>
    </View>
  )
}

export default WelcomePage