
import BottomNavBarPro from '@/components/BottomNavBarPro';
import React from 'react';
import { View, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
const DashboardLayout = ({ children }) => {
  const insets = useSafeAreaInsets();
  return (
    

    <View className='flex-1 '>
      
      {children}
      <BottomNavBarPro />
    </View>





  );
};

export default DashboardLayout;
