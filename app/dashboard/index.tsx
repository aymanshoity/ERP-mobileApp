import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SalesReport from './modules/report/sales_report';
import StockReport from './modules/report/stock_report';
import SoldProductsReport from './modules/report/sold_product_report';
import ProductEntryReport from './modules/report/products_entry_report';
import DashboardContent from './_components/DashboardContent';
import CurrentStock from './modules/stock/stock_report';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const Stack = createNativeStackNavigator();
const DashboardMain = () => {
  return (
   <GestureHandlerRootView>
 <Stack.Navigator initialRouteName='dashboard_content' screenOptions={{
        headerStyle: {backgroundColor: '#e4e4e7'},
        contentStyle:{backgroundColor: '#fafafa' },
        headerTitleStyle: {color: '#00000' },
        headerTitleAlign: 'center'}} >
        <Stack.Screen name="dashboard_content" component={DashboardContent}  options={{ headerShown: false }}/>
        <Stack.Screen name="current_stock" component={CurrentStock} options={{ headerTitle:'Current Stock' }} />
        <Stack.Screen name="sales_report" component={SalesReport} options={{ headerTitle:'Sales Report' }} />
        <Stack.Screen name="stock_report" component={StockReport} options={{ headerTitle:'Stock Report' }}/>
        <Stack.Screen name="sold_products_report" component={SoldProductsReport}  options={{ headerTitle:'Sold Products Report' }}/>
        <Stack.Screen name="product_entry_report" component={ProductEntryReport} options={{ headerTitle:'Product Entry Report' }}/>
      </Stack.Navigator>
   </GestureHandlerRootView>
     
    
  )
}



export default DashboardMain