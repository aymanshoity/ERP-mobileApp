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

type stockReportProps={
   stockReport: {
      keyward: string;
      location: string;
      pageno: number;
      page_size: number;
    };
 }

export const getProductSearchResultforsales  = async ({stockReport}:stockReportProps) => {
   const { keyward,location,pageno,page_size,category}=stockReport;
   console.log(pageno)
   try {
      const response = await Axios.get(`/api/product/Details/?keyward=${keyward}&Warehouse=${location}&page=${pageno}&page_size=${page_size}&parentCategory=${category}&quantity=0&is_active=true`,getConfig());
      //  //console.log(response);
      if (response?.status === 200) {
        
         return response?.data
      }
   } catch (error) {

      return false;
   }
};



