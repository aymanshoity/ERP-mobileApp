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

type soldProductReportProps={
   soldProductReport: {
      keyward: string;
      location: string;
      start:string;
      end:string
    };
 }

export const getSoldProducts  = async ({soldProductReport}:soldProductReportProps) => {
   const { keyward,location,start,end}=soldProductReport;
 
   try {
      const response = await Axios.get(`/api/order/solditems/?keyward=${keyward}&start=${start}&end=${end}&&invoice__location__id=${location}`,getConfig());
      // //console.log(response);
      if (response?.status === 200) {
         
         return response?.data
      }
   } catch (error) {
      //console.log(error);
      return false;
   }
};



