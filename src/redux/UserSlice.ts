import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface UserDataType {
  // Add specific fields if needed
  [key: string]: any;
}

export interface AuthStateType {
  userData: UserDataType;
  authToken: string;
  isAuthenticated: boolean;
}

const initialState: AuthStateType = {
  userData: {},
  authToken: "",
  isAuthenticated: false,
};

const UserSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUserData: (state, action: PayloadAction<UserDataType>) => {
      state.userData = action.payload;
    },
    setAuthToken: (state, action: PayloadAction<string>) => {
      state.authToken = action.payload;
    },
    setAuthenticated: (state, action: PayloadAction<boolean>) => {
      state.isAuthenticated = action.payload;
    },
    logout: (state) => {
      state.userData = {};
      state.authToken = "";
      state.isAuthenticated = false;
    }
  },
});

export const { setUserData, setAuthToken, setAuthenticated, logout } = UserSlice.actions;
export default UserSlice.reducer;
