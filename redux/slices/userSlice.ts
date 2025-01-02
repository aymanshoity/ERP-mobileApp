import { createSlice } from "@reduxjs/toolkit";

interface userState {
   userInfo: object | null,
   is_Authenticated: boolean
}

const initialState : userState={
   userInfo:null,
   is_Authenticated:false,
}
export const userSlice = createSlice({
   name: 'user',
   initialState,
   reducers: {
      login: (state, action) => {
         state.userInfo = action.payload;
         state.is_Authenticated = true
      },
      logout: (state) => {
         state.userInfo = null;
         state.is_Authenticated = false
      },
   }
})

export const { login, logout } = userSlice.actions
export default userSlice.reducer