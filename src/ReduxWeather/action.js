// Action Types
export const FETCH_WEATHER_SUCCESS = "FETCH_WEATHER_SUCCESS";
export const FETCH_WEATHER_FAILURE = "FETCH_WEATHER_FAILURE";

// Action Creators
export const WeatherSuccess = (weather) => ({
    type: FETCH_WEATHER_SUCCESS,
    payload: weather,
});

export const WeatherFailure = (error) => ({
    type: FETCH_WEATHER_FAILURE,
    payload: error,
});
