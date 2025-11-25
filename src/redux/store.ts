import { combineReducers, configureStore } from "@reduxjs/toolkit";
import UserReducer, { AuthStateType } from "../redux/UserSlice";

export interface RootState {
  userData: AuthStateType;
}

const rootReducer = combineReducers({
  userData: UserReducer,
});

const store = configureStore({
    reducer:rootReducer
})

export default store;