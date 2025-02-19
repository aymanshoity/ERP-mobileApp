import Axios from "@/api/Axios";
import { userStore } from "@/redux/store/store";


const getConfig = () => {
   const token = userStore?.getState().userInfo?.token;
   const config = {
     headers: {
       Authorization: `Token ${token}`,
     },
   };
   return config;
 };

type salesSummaryProps={
   todaysSalesSummary: {
      start:string;
      end:string,
      location: number;
    };
 }

export const getSalesSummaryReport  = async ({todaysSalesSummary}:salesSummaryProps) => {
   const {start,end,location}=todaysSalesSummary;
   // //console.log('hh')
   // //console.log(todaysSalesSummary)
 
   try {
      const response = await Axios.get(`/api/order/invoices/?is_public=${
         userStore?.getState().userInfo?.Protected ? true : ""
        }&start=${start}&end=${end}&location=${location}`,getConfig());
      // //console.log(response);
      if (response?.status === 200) {
         
         return response?.data
      }
   } catch (error) {
       //console.log(error);
      return false;
   }
};



