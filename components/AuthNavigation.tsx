
import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { RootState, userStore } from '@/redux/store/store'
import { router, Slot } from 'expo-router';
export const AuthNavigation = () => {
   const token=useSelector((state:RootState)=>state?.userInfo?.token)
   // //console.log(token)
 
   useEffect(()=>{
      if(token===undefined){
         // //console.log('fsdf')
         return router.replace('/login')}
         else {
            // //console.log('kkk')
            return router.push({pathname:'/dashboard'})}
   },[token])

return ( <Slot/>)
  



}

