import { FETCH_WEATHER_SUCCESS, FETCH_WEATHER_FAILURE } from './action'; // Adjust the import path if necessary

const initialState = {
    weather: null,
    error: null,
};

const WeatherReducer = (state = initialState, action) => {
    switch (action.type) {
        case FETCH_WEATHER_SUCCESS:
            return {
                ...state,
                weather: action.payload,
                error: null,
            };
        case FETCH_WEATHER_FAILURE:
            return {
                ...state,
                error: action.payload,
            };
        default:
            return state;
    }
};

export default WeatherReducer;
