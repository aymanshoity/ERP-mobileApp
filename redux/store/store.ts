import { configureStore } from "@reduxjs/toolkit";
import userReducer  from "../slices/userSlice";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persistStore, persistReducer } from 'redux-persist'
import { FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from "redux-persist";
const persistConfig= {
   key:'LifeStylePOS',
   storage :AsyncStorage

}
const persistedReducer=persistReducer(persistConfig,userReducer)
export const userStore=configureStore({
   reducer:persistedReducer,
   middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        },
      }),
    
})



export const persistor=persistStore(userStore)
export type RootState = ReturnType<typeof userStore.getState>;
export type AppDispatch = typeof userStore.dispatch;
