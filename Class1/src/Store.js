import { configureStore } from "@reduxjs/toolkit";
import CounterReducer from "./CounterSlice";

const store=configureStore({
    reducers:{
        counter: CounterReducer
    }
})

export default store;