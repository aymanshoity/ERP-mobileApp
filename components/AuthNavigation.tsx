import { View, Text } from 'react-native'
import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { RootState, userStore } from '@/redux/store/store'
import { router, Slot } from 'expo-router'

const AuthNavigation = () => {
   // const user=useSelector((state:RootState)=>state)
   const token=useSelector((state:RootState)=>state?.userInfo?.token)
   
   // console.log(user?.user)
   // console.log(token)
  
   useEffect(()=>{
      if(token===undefined) router.push({pathname:'/(login)'})
         else router.push({pathname:'/(dashboard)'})
   },[token])
  return <Slot/>
}

export default AuthNavigation