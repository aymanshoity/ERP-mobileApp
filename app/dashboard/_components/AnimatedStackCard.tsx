import { View, Text } from 'react-native'
import React, { useEffect, useState } from 'react'
import { getAllLocationsPlain } from '@/actions/warehouseActions'
import Summary from './Summary'
import { GestureHandlerRootView } from 'react-native-gesture-handler'

const AnimatedStackCard = () => {
   const [reload, setReload] = useState(false)
   const [outletList, setOutletList] = React.useState([]);
   const [actualIndex, setActualIndex] = React.useState(-1);
   useEffect(() => {

      getAllLocationsPlain()
         .then(result => {
            if (result !== undefined) {
               setOutletList(result)
               setActualIndex(result.length-1)
            }

         })
   }, [reload])
   
   return (
      <GestureHandlerRootView className='flex-1'>
 <View className='flex-1 items-center justify-center'>
         {outletList.map((outlet,index)=>{
            return <Summary key={index} index={index} actualIndex={actualIndex} setActualIndex={setActualIndex} outlet={outlet}/>
         })}
      </View>
      </GestureHandlerRootView>
     
   )
}

export default AnimatedStackCard