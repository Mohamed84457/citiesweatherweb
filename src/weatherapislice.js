import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const thungweatherrequest = createAsyncThunk(
  "thungweatherrequest",
  async (payload) => {
    console.log(payload);
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?lat=${payload.lat}&lon=${payload.log}&appid=2a1d901e60eb2076336b4ddecc36173e`
    );
    const temp = Math.round(response.data.main.temp - 273.15);
    const weatherdescription = response.data.weather[0].main;
    const min_temp = Math.round(response.data.main.temp_min - 273.15);
    const max_temp = Math.round(response.data.main.temp_max - 273.15);
    const humidity = response.data.main.humidity;
    const iconid = response.data.weather[0].icon;
    const visibility = response.data.visibility;
    const windSpeed = response.data.wind.speed;

    return {
      temp,
      weatherdescription,
      max_temp,
      min_temp,
      iconid,
      visibility,
      humidity,
      windSpeed,
    };
  }
);

const Weatherslice = createSlice({
  name: "weatherrequest",
  initialState: {
    details: "egypt capital",
    nameofcity: "cairo",
    weather: {},
    isload: true,
  },
  reducers: {
    changecitydetails: (currentstate, action) => {
      currentstate.details = action.payload.description;
    },
    changecityname: (currentstate, action) => {
      currentstate.nameofcity = action.payload.title;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(thungweatherrequest.pending, (currentstate, action) => {
        currentstate.isload = true;
      })
      .addCase(thungweatherrequest.fulfilled, (currentstate, action) => {
        currentstate.isload = false;
        currentstate.weather = action.payload;
      })
      .addCase(thungweatherrequest.rejected, (currentstate, action) => {
        currentstate.isload = false;
        console.log(Error("no request"));
      });
  },
});

export default Weatherslice.reducer;
export const { changecitydetails, changecityname } = Weatherslice.actions;
