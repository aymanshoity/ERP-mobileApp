import Axios from "@/api/Axios";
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


type barcodeEntryReportProps = {
   productEntryReport: {
      keyward: string;
      location: string;
      category: string;
      start: string;
      end: string;
      marchand: string;
      pageno: number;
      page_size: number;
   };
}

export const getFilteredEntry = async ({ productEntryReport }: barcodeEntryReportProps) => {
   const { keyward, location, start, end, category, marchand, page_size, pageno } = productEntryReport;
   console.log(productEntryReport)
   try {
      // product/productentryledger/?start=&end=&page=1&page_size=100000000&ProductLocation__Warehouse__id=&ProductLocation__ProductDetails__Merchandiser__id=&ProductLocation__ProductDetails__Category__id=&keyword=C120
      const response = await Axios.get(`/api/product/productentryledger/?start=${start}&end=${end}&page=${pageno}=&page_size=100000000&ProductLocation__Warehouse__id=${location}&ProductLocation__ProductDetails__Merchandiser__id=${marchand}&ProductLocation__ProductDetails__Category__id=${category}&keyword={keyward}`, getConfig());
      console.log(response.data);
      if (response?.status === 200) {

         return response.data
      }
   } catch (error) {
      console.log(error)
      return false;
   }
};



