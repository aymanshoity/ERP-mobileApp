import { View, Text, StyleSheet, TouchableOpacity, Image, Pressable } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { LinearGradient } from 'expo-linear-gradient';
import { getAllAccount } from '@/actions/accountsAction';
import { getSalesSummaryReport } from '@/actions/report';
import { getSalesReportP } from '@/actions/reportActions';
import { userStore } from '@/redux/store/store';
import { Surface } from 'react-native-paper';
import { getAllLocationsPlain } from '@/actions/warehouseActions';
import ChipLocation from '@/components/ChipLocation';
import Animated, { Extrapolation, interpolate, RollOutLeft, useAnimatedStyle, useDerivedValue, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { FlingGestureHandler, State, Directions } from 'react-native-gesture-handler';
type arr = {
  name: any;
  total: number;
  payment: number;
  type: any;
}
interface locationProps {
  index: number
  outlet: object
  animatedValue: any
  currentIndex: any
  prevIndex: any
  dataLength: number
  maxVisibleItems: number,

}
const SummaryCard = ({ outlet, index, animatedValue, currentIndex, prevIndex, dataLength, maxVisibleItems }: locationProps) => {
  // //console.log(outlet)
  const [isLocationPressed, setLocationPressed] = useState(false)
  const [reload, setReload] = useState(false)
  const [outletList, setOutletList] = React.useState([]);
  const location = useRef(outlet?.id);
  var formatter = new Intl.NumberFormat("en-IN");
  let total_payments = useRef([]);
  let total_invoice = useRef(0);
  let total_sales = useRef(0);
  let total_payment = useRef(0);
  let total_due = useRef(0);
  var currentdate = new Date();
  var datetime = currentdate.getFullYear() + "-" + (currentdate.getMonth() + 1) + "-" + currentdate.getDate() + "T00:00:00";
  const animatedStyle = useAnimatedStyle(() => {
    const translateY = interpolate(animatedValue.value, [index - 1, index, index + 1], [-30, 1, 30]);
    const translateY2 = interpolate(animatedValue.value, [index - 1, index, index + 1], [-200, 1, 200]);
    const scale = interpolate(animatedValue.value, [index - 1, index, index + 1], [0.9, 1, 1.1]);
    const opacity = interpolate(animatedValue.value, [index - 1, index, index + 1], [1, 1, 0]);
    return {
      transform: [{ translateY: index === prevIndex.value ? translateY2 : translateY },
      { scale }],
      opacity:
        index < currentIndex.value + maxVisibleItems - 1
          ? opacity
          : index === currentIndex.value + maxVisibleItems - 1
            ? withTiming(1)
            : withTiming(0),
    }

  })



  useEffect(() => {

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

  return (
    <FlingGestureHandler
      key="up"
      direction={Directions.UP}
      onHandlerStateChange={(ev) => {
        // //console.log('Gesture detected up:', ev.nativeEvent.state);
        if (ev.nativeEvent.state === State.END) {
          if (currentIndex.value > 0) {  // Prevent going before the first card
            animatedValue.value = withTiming((currentIndex.value -= 1));
            prevIndex.value = currentIndex.value - 1;
          }
        }
      }}
    >
      <FlingGestureHandler
        key="down"
        direction={Directions.DOWN}
        onHandlerStateChange={(ev) => {
          // //console.log('Gesture detected down:', ev.nativeEvent.state);
          if (ev.nativeEvent.state === State.END) {
            if (currentIndex.value !== dataLength - 1) {  // Prevent going past the last card
              animatedValue.value = withTiming((currentIndex.value += 1));
              prevIndex.value = currentIndex.value;
            }
          }
        }}
      >
        <Animated.View className='absolute' style={[{ zIndex: dataLength - index }, animatedStyle]}>
          <LinearGradient colors={['#23074D', '#85333E', '#85333E']} locations={[.23, .73, 1]}
            start={{ x: 0.26, y: 0.2 }} end={{ x: 0.78, y: 1 }} style={{ borderRadius: 10 }}
            className='w-full rounded-lg h-fit text-white p-5 pb-10 shadow-lg' >
            <View className='flex flex-row items-center justify-between'>
              <Text className='text-white text-2xl font-bold '>Today's Report</Text>
              <ChipLocation />

            </View>
            <Text className='text-white text-[10px]'>{outlet.name}</Text>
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
      </FlingGestureHandler>
    </FlingGestureHandler>



  )
}




export default SummaryCard;