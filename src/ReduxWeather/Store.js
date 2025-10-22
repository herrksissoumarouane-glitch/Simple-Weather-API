import { createStore } from "redux";
import WeatherReducer from "./WeatherReducer";

const store =createStore(WeatherReducer)
export default store