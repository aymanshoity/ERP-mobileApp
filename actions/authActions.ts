import Axios from "@/api/Axios";



export const signIn = async (logInformValues) => {
  
   try {
      const response = await Axios.post("/api/contact/login/", 
         logInformValues);
      // console.log(response);
      if (response?.status === 200) {
         // console.log(response.data.token)
         return response.data.token
      }
   } catch (error) {
      return error
   }
};