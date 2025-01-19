import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import React from 'react';

interface SubModuleListProps {
  module: string;
  navigation:any
}

interface SubModule {
  url: string;
  name: string;
  icon: string;
}

const SubModuleList: React.FC<SubModuleListProps> = ({ module ,navigation}) => {
 
  const submoduleList: Record<string, SubModule[]> = {
    report: [
      { url: 'sales_report', name: 'Sales Report', icon: '' },
      { url: 'stock_report', name: 'Stock Report', icon: '' },
      { url: 'sold_products_report', name: 'Product Entry Report', icon: '' },
      { url: 'product_entry_report', name: 'Sold Products Report', icon: '' },
    ],
  };

  return (
    <View>
      {submoduleList[module] && (
        <FlatList
          nestedScrollEnabled
          horizontal
          showsHorizontalScrollIndicator={false}
          data={submoduleList[module]}
          keyExtractor={(item) => item?.url}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={()=>navigation.navigate(`${item.url}`)}  className='bg-blue-200 w-[80px] h-[80px] rounded-md flex-1 justify-center items-center mr-3'>
              <Text style={{ color: '#FFF' }}>{item.name}</Text>
            </TouchableOpacity>
            // style={{ width: 80, height: 80, backgroundColor: '#1F2937', borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginRight: 10 }}
          )}
        />
      )}
    </View>
  );
};

export default SubModuleList;
