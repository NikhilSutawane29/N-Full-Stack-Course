// Redux Toolkit
import { configureStore } from '@reduxjs/toolkit';
import todoReducer from '../features/todo/todoSilce'; 



export const store = configureStore({
    reducer: todoReducer,  // Set the todo reducer as the root reducer
});

