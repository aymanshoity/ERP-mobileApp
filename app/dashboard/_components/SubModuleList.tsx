import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import { Icon } from 'react-native-paper';


interface SubModuleListProps {
  module: string;
  navigation: any
}

interface SubModule {
  url: string;
  name: string;
  icon: string;
}

const SubModuleList: React.FC<SubModuleListProps> = ({ module, navigation }) => {

  const submoduleList: Record<string, SubModule[]> = {
    stock: [
      { url: 'current_stock', name: 'Current Stock', icon: require('../../../assets/images/current_stock.png') },
      
    ],
    report: [
      { url: 'sales_report', name: 'Sales Report', icon: require('../../../assets/images/sales_report.png') },
      { url: 'stock_report', name: 'Stock Report', icon: require('../../../assets/images/stock_report.png') },
      { url: 'sold_products_report', name: 'Sold Product Report', icon: require('../../../assets/images/sold_product_report.png') },
      { url: 'product_entry_report', name: 'Product Entry Report', icon: require('../../../assets/images/product_entry_report.png') },
    ],
  };

  return (
    <View className='h-fit'>
      {submoduleList[module] && (
        <FlatList
          nestedScrollEnabled
          horizontal
          data={submoduleList[module]}
          keyExtractor={(item) => item?.url}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => navigation.navigate(`${item.url}`)} className='mr-3 flex-1 justify-center items-center '>
             
             
              <View className='bg-stone-200 border border-stone-300  rounded-full p-2 mb-2'>
              <Icon 
                source={item.icon}
                size={50}
              />
              </View>
            <Text className='text-[10px] text-stone-700'>{item.name.split('Report')}</Text>
            <Text className='text-[10px] text-stone-700'> {item.name.includes('Report') &&  <Text>Report</Text>}</Text>
              
            </TouchableOpacity>
            
            // style={{ width: 80, height: 80, backgroundColor: '#1F2937', borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginRight: 10 }}
          )}
        />
      )}
    </View>
  );
};

export default SubModuleList;
