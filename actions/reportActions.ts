import Axios from "@/api/Axios";
import SalesReport from "@/app/dashboard/modules/report/sales_report";
import { userStore } from "@/redux/store/store";


const getConfig = () => {
   const token = userStore.getState().userInfo?.token;
   const config = {
     headers: {
       Authorization: `Token ${token}`,
     },
   };
   return config;
 };

type salesReportProps={
   salesReport: {
      keyward: string;
      start: string;
      end: string;
      location: string;
      status: any;
      pageno: number;
      page_size: number;
    };
 }

export const getSalesReportP = async ({salesReport}:salesReportProps) => {
   const { keyward,start,end,location,status,pageno,page_size}=salesReport;
   //console.log(pageno)
   try {
      const response = await Axios.get(`/api/order/invoicesP/?keyward=${keyward}&start=${start}&end=${end}&invoice_number=&delivery_date=&Payment_method=&status=${status}&contact=&location=${location}&account=&page=${pageno}&page_size=${page_size}`,getConfig());
      //  //console.log(response);
      if (response?.status === 200) {
         // //console.log('kkk')
         // //console.log(response?.data?.results)
         return response?.data
      }
   } catch (error) {

      return false;
   }
};



