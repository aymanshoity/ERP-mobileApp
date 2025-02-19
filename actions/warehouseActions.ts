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

export const getAllLocationsPlain = async () => {

   try {
      const response = await Axios.get("/api/hrm/Officeall/",getConfig());
      // //console.log(response);
      if (response?.status === 200) {
         // //console.log(response.data.token)
         return response.data
      }
   } catch (error) {
      //console.log(error)
      return false;
   }
};
export const getAllLocation = async () => {

   try {
      let Office = userStore.getState().userInfo?.profile?.Office;
      const response = await Axios.get(`/api/hrm/Office/?id=${Office}`,getConfig());
      // //console.log(response);
      if (response?.status === 200) {
         // //console.log(response.data.token)
         return response.data
      }
   } catch (error) {
      //console.log(error)
      return false;
   }
};
export const getAllTransferLocation = async () => {

   try {
      const response = await Axios.get(`/api/hrm/Office/?is_office=false`,getConfig());
      // //console.log(response);
      if (response?.status === 200) {
         // //console.log(response.data.token)
         return response.data
      }
   } catch (error) {
      //console.log(error)
      return false;
   }
};