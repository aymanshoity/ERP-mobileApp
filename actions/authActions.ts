import Axios from "@/api/Axios";
import { Alert } from "react-native";



export const signIn = async (logInformValues) => {

   try {
      const response = await Axios.post("/api/contact/login/",
         logInformValues);
      //  //console.log(response);
      if (response?.status === 200) {
         // //console.log(response.data.token)
         return response.data
      }
   } catch (error) {
      Alert.alert("Unable to log in with provided credentials.");

      return false;
   }
};