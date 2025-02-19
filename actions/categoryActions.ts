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

export const getAllCategory = async () => {

   try {
      const response = await Axios.get("/api/product/category/",getConfig());
      //  //console.log(response);
      if (response?.status === 200) {
         //   //console.log(response.data)
         return response.data
      }
   } catch (error) {
      //console.log(error)
      return false;
   }
};
