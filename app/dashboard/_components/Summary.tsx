import { View, Text, StyleSheet, TouchableOpacity, Image, Pressable } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { LinearGradient } from 'expo-linear-gradient';
import { getAllAccount } from '@/actions/accountsAction';
import {  getSalesSummaryReport } from '@/actions/report';
import { getSalesReportP } from '@/actions/reportActions';
import { userStore } from '@/redux/store/store';
import { Surface } from 'react-native-paper';
import { getAllLocationsPlain } from '@/actions/warehouseActions';
import ChipLocation from '@/components/ChipLocation';
import Animated, { Extrapolation, interpolate, useAnimatedStyle, useDerivedValue, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
type arr = {
  name: any;
  total: number;
  payment: number;
  type: any;
}
interface locationProps {
  outlet: object
  index: number
  actualIndex: number
  setActualIndex: React.Dispatch<React.SetStateAction<number>>


}
const Summary = ({ outlet, index, actualIndex, setActualIndex }: locationProps) => {
  const [isLocationPressed, setLocationPressed] = useState(false)
  const [reload, setReload] = useState(false)
  const [outletList, setOutletList] = React.useState([]);
  const location = useRef(outlet?.id);
  const position = useSharedValue({ x: 0, y: 0 })
  const lastOffset = useSharedValue({ x: 0, y: 0 })
  const value = useSharedValue(outletList.length)
  var formatter = new Intl.NumberFormat("en-IN");
  let total_payments = useRef([]);
  let total_invoice = useRef(0);
  let total_sales = useRef(0);
  let total_payment = useRef(0);
  let total_due = useRef(0);
  var currentdate = new Date();
  var datetime = currentdate.getFullYear() + "-" + (currentdate.getMonth() + 1) + "-" + currentdate.getDate() + "T00:00:00";
  
  
  const rotate = useDerivedValue(() => {
    return interpolate(
      index,
      [value.value - 3, value.value - 2, value.value - 1, value.value],
      [0, 8, -8,0],
      Extrapolation.CLAMP
    )
  })
  const additionalTranslate = useDerivedValue(() => {
    return interpolate(
      index,
      [value.value - 3, value.value - 2, value.value - 1, value.value],
      [0, 30, -30,0],
      Extrapolation.CLAMP
    )
  })
  const scale = useDerivedValue(() => {
    return interpolate(
      index,
      [value.value - 3, value.value - 2, value.value - 1, value.value],
      [0.2, 0.9, 0.9, 1],
      Extrapolation.CLAMP
    )
  })
  const rnStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          rotateZ: `${rotate.value}deg`
        },
        {
          translateX: position.value.x + additionalTranslate.value
        },
        {
          translateY: position.value.y,
        },
        {
          scale: scale.value,
        },
      ]
    }
  })
  //  //console.log(location)
  // const location = useRef(userStore.getState().userInfo?.profile.Office);
useEffect(() => {
    value.value = withSpring(actualIndex, {
      damping: 10,
      stiffness: 100
    })
  }, [actualIndex])
  useEffect(() => {
    getAllAccount()
      .then(result => {
        // //console.log(result)
        if (result !== undefined) {
          result.map((r) => {
            const arr = {
              name: r.name,
              total: 0,
              payment: 0,
              type: r.type,
            };
            total_payments.current.push(arr);
          })
        }
      })
    getAllLocationsPlain()
      .then(result => {
        if (result !== undefined) {
          setOutletList(result)
        }

      })
  }, [reload])
  const todaysSalesReport = {

    start: datetime,
    end: datetime,
    location: location.current,
  };
  //  //console.log('kk',todaysSalesReport)
  useEffect(() => {
    getSalesSummaryReport({ todaysSalesSummary: todaysSalesReport }).then(result => {
      // //console.log('kk',result)
      if (result !== undefined) {
        total_invoice.current = 0;
        total_sales.current = 0;
        total_payment.current = 0;
        total_due.current = 0;
        for (let i = 0; i < total_payments.current.length; i++) {
          total_payments.current[i].payment = 0;
          total_payments.current[i].total = 0;
        }
        result.map((d) => {
          total_payments.current.map((account) => {
            if (account.name == d.Payment_method) {
              account.payment =
                parseFloat(account.payment) + parseFloat(d.payment);
              account.total = parseFloat(account.total) + parseFloat(d.bill);
            }
          });
          total_invoice.current = parseInt(total_invoice.current) + 1;
          total_sales.current = total_sales.current + parseInt(d.bill);
          total_payment.current = total_payment.current + parseInt(d.payment);
          total_due.current = total_due.current + parseInt(d.due);

        });
      }
    })



  }, [reload])
  const panGestureHandle=Gesture.Pan()
  
  .onUpdate(({translationX,translationY})=>{
    position.value={
      x:translationX+lastOffset.value.x,
      y:translationY+lastOffset.value.y,
    }
  })
  .onEnd(()=>{
    if(Math.abs(position.value.x)<100 && Math.abs(position.value.y)<100){
      lastOffset.value={x:0,y:0}
      position.value=withSpring({x:0,y:0})
    }else{
      lastOffset.value={x:0,y:0}
      position.value=withTiming({
        x:position.value.x*10,
        y:position.value.y*10
      })
      setActualIndex(actualIndex-1)
      outletList.pop()
    }
  })
  return (
    <GestureDetector gesture={panGestureHandle}>
    <Animated.View className='absolute' style={[{ zIndex: actualIndex + 1 }, rnStyle]}>
      <LinearGradient colors={['#23074D', '#85333E', '#85333E']} locations={[.23, .73, 1]}
        start={{ x: 0.26, y: 0.2 }} end={{ x: 0.78, y: 1 }} style={{ borderRadius: 10 }}
        className='w-full rounded-lg h-fit text-white p-5 pb-10 shadow-lg' >
        <View className='flex flex-row items-center justify-between'>
          <Text className='text-white text-2xl font-bold '>Today's Report</Text>
          <ChipLocation reload={reload} setReload={setReload} isLocationPressed={isLocationPressed} setLocationPressed={setLocationPressed} outlets={outletList} locationId={location.current} />

        </View>

        <View className='flex flex-row items-center'>
          <View className='w-1/2 flex flex-col items-start justify-center gap-5 mt-5 '>
            <View>
              <Text className='text-white font-light'>Invoices</Text>
              <Text className='text-white text-xl font-bold'>{total_invoice.current}</Text>
            </View>
            <View>
              <Text className='text-white font-light'>Collection</Text>
              <Text className='text-white text-xl font-bold'>{formatter.format(total_payment.current)} BDT</Text>
            </View>



          </View>
          <View className='w-1/2 flex flex-col items-start justify-center gap-5  mt-5'>

            <View>
              <Text className='text-white font-light'>Bills</Text>
              <Text className='text-white text-xl font-bold'>{formatter.format(total_sales.current)} BDT</Text>
            </View>

            <View>
              <Text className='text-white font-light'>Due</Text>
              <Text className='text-white text-xl font-bold'> {total_due.current > 0
                ? formatter.format(total_due.current)
                : 0}{" "}
                BDT</Text>
            </View>

          </View>
        </View>

      </LinearGradient>
    </Animated.View>
    </GestureDetector>

  )
}




export default Summary;