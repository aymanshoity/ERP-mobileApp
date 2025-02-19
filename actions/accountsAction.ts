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



export const getAllAccount   = async () => {
   
 
   try {
      const response = await Axios.get(`/api/accounting/accounts/`,getConfig());
      //  //console.log(response);
      if (response?.status === 200) {
         
         return response?.data
      }
   } catch (error) {
      //console.log(error);
      return false;
   }
};



