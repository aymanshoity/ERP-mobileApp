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

type stockReportProps={
   barcode:string
}

export const getBarcodeScannedData  = async ({barcode}:stockReportProps) => {
   // console.log(barcode)

   try {
      const response = await Axios.get(`/api/product/Details/?barcode=${barcode}&ProductDetails_`,getConfig());
      // console.log(response.data);
      if (response?.status === 200) {
        
         return response?.data
      }
   } catch (error) {

      return false;
   }
};



