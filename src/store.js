import { configureStore } from "@reduxjs/toolkit";
import Weatherrequest from "./weatherapislice";
export const store =configureStore({
    reducer:{
        Weatherrequest,//Weatherslice
    },
})