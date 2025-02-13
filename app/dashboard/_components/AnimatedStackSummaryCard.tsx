import { View, Text } from 'react-native'
import React, { useEffect, useState } from 'react'
import { getAllLocationsPlain } from '@/actions/warehouseActions'
import Summary from './Summary'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import SummaryCard from './SummaryCard'
import { useSharedValue } from 'react-native-reanimated'

const AnimatedStackSummaryCard = () => {
   const [outletList, setOutletList] = React.useState([]);
   const animatedValue = useSharedValue(0)
   const currentIndex = useSharedValue(0)
   const prevIndex = useSharedValue(0)
   useEffect(() => {

      getAllLocationsPlain()
         .then(result => {
            if (result !== undefined) {
               setOutletList(result)
            }

         })
   }, [])

   return (
     
         <View className='flex-1 items-center justify-center'>
            {outletList.map((outlet, index) => {
               return <SummaryCard
                  key={index}
                  index={index}
                  outlet={outlet}
                  animatedValue={animatedValue}
                  currentIndex={currentIndex}
                  prevIndex={prevIndex}
                  dataLength={outletList.length}
                  maxVisibleItems={3}
               />
            })}
         </View>
      

   )
}

export default AnimatedStackSummaryCard