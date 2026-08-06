import { configureStore } from "@reduxjs/toolkit";
import  userSlice from "./slices/UserSlices";


const store = configureStore({
    reducer: {

        user: userSlice,
    },
});

export default store;