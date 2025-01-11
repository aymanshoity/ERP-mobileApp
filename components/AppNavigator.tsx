import { View, Text, } from 'react-native'
import 'react-native-gesture-handler';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItem, DrawerItemList } from '@react-navigation/drawer';
const Drawer = createDrawerNavigator();
import POS from '../app/(dashboard)/(pos)/index'
import BarcodeScan from '../app/(dashboard)/(barcode_scan)/index'
import Dashboard from '../app/(dashboard)/index'
import AppBar from './AppBar';
import { Avatar ,Button} from 'react-native-paper';
import React, { useEffect } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { router } from 'expo-router'
import Icon from 'react-native-vector-icons/FontAwesome';
const AppNavigator = () => {
  useEffect(() => {
    const checkToken = async () => {
      await AsyncStorage.getItem('persist:LifeStylePOS')
        .then(result => {
          console.log(result)
        })

    }
    checkToken()
  }, [])

  const handleLogout = async () => {
    await AsyncStorage.removeItem('persist:LifeStylePOS')
      .then(result => {
        console.log(result)
        if (result !== null) {
          router.push({ pathname: '/(login)' })
        }
      })
  }
  return (

    <Drawer.Navigator  drawerContent={props => {
      return (
        <DrawerContentScrollView  {...props}  >
          <View className='right-0 top-0 mt-5 absolute z-10 '>
            <Button   onPress={()=>props.navigation.closeDrawer()}><Icon name="angle-left" size={30}  /></Button>
          </View>
          <View className='flex flex-col items-center gap-5 justify-start bg-[#fafafa] p-5'>
            <Avatar.Image size={72} source={require('../assets/images/chuppu.jpg')} />
            <Text className='text-xl font-semibold'>Chupa Chup Chuppu</Text>
          </View>
          <DrawerItemList  {...props} />
          <View className='flex flex-col items-start  justify-start bg-[#fafafa] '>
            <Button  onPress={handleLogout}>LogOut</Button>
          </View>

        </DrawerContentScrollView>

      )
    }} screenOptions={{ drawerStyle:{
      backgroundColor:'#fafafa',
      borderRadius:0,
      borderTopRightRadius:0,
      borderTopLeftRadius:0,
      borderBottomRightRadius:0,
      borderBottomLeftRadius:0,
    }, overlayColor: 'rgba(0,0,0,0.7)', header: ({ navigation }) => <AppBar navigation={navigation} /> }}>
      <Drawer.Screen name='Dashboard' component={Dashboard} />
      <Drawer.Screen name='Barcode Scan' component={BarcodeScan} />
      <Drawer.Screen name='POS' component={POS} />
    </Drawer.Navigator>

  )
}

export default AppNavigator