import { View, Text } from 'react-native';
import React from 'react';

import { Tabs } from 'expo-router';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon2 from 'react-native-vector-icons/Fontisto';

const BottomNavBar = () => {
  return (
    <Tabs
      initialRouteName="dashboard"
      screenOptions={{
        tabBarStyle: {
          backgroundColor: '#1F2937',
          height: 70,
        },
        headerShown: false,
        tabBarActiveTintColor: '#FFFFFF',
        tabBarInactiveTintColor: '#9CA3AF',
      }}
    >
      <Tabs.Screen
        name="dashboard"
        options={{
          tabBarLabel: 'Dashboard',
          tabBarIcon: () => (
            <Icon name="dashboard" color='#fff' size={16} />
          ),
        }}
      />
      <Tabs.Screen
        name="barcode_scan"
        options={{
          tabBarLabel: 'Barcode Scan',
          tabBarIcon: () => (
            <View
              style={{
                marginTop: -8,
                marginLeft: 2,
                width: 80,
                height: 80,
                backgroundColor: '#fafafa',
                borderRadius: 40,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <View
                style={{
                  width: 64,
                  height: 64,
                  backgroundColor: '#1F2937',
                  borderRadius: 32,
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderColor: '#1F2937',
                  borderWidth: 2,
                }}
              >
                <Icons name="barcode-scan" color='#fff' size={16} />
              </View>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="pos"
        options={{
          tabBarLabel: 'POS',
          tabBarIcon: () => (
            <Icon2 name="shopping-pos-machine" color='#fff' size={16} />
          ),
        }}
      />
    </Tabs>
  );
};

export default BottomNavBar;
