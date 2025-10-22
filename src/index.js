import React from 'react';
import ReactDOM from 'react-dom/client';     
import { Provider } from 'react-redux';
import store from './ReduxWeather/Store';
import Weather from './ComponentsWeather/Weather';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>   
    <Provider store={store}>
      <Weather />
    </Provider>
  </React.StrictMode>
);

 
