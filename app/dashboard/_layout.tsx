
import BottomNavBarPro from '@/components/BottomNavBarPro';
import React from 'react';
import { View, ScrollView, SafeAreaView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
const DashboardLayout = ({ children }) => {
  const insets = useSafeAreaInsets();
  return (
    

    <SafeAreaView className='flex-1 '>
      
      {children}
      <BottomNavBarPro />
    </SafeAreaView>





  );
};

export default DashboardLayout;
