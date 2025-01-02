import { View, Text } from 'react-native'
import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { RootState } from '@/redux/store/store'
import { router, Slot } from 'expo-router'

const AuthNavigation = () => {
   const user=useSelector((state:RootState)=>state.user?.userInfo?.token)
   console.log(user)
   useEffect(()=>{
      if(user===null) router.push({pathname:'/(login)'})
         else router.push({pathname:'/(dashboard)'})
   },[user])
  return <Slot/>
}

export default AuthNavigation