import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { AuthState, User } from "./authTypes";

const initialState: AuthState = {
    user: null,
    accessToken: null,
    isAuthenticated: false,
    loading: false,
    error: null
};

interface AuthPayload {
    user: User;
    accessToken: string;
}

const authSlice = createSlice({

    name: "auth",

    initialState,

    reducers: {

        setCredentials: (
            state,
            action: PayloadAction<AuthPayload>
        ) => {

            state.user = action.payload.user;

            state.accessToken = action.payload.accessToken;

            state.isAuthenticated = true;

            state.error = null;
        },

        logout: (state) => {

            state.user = null;

            state.accessToken = null;

            state.isAuthenticated = false;

            state.error = null;
        }

    }

});

export const { setCredentials, logout } = authSlice.actions;

export default authSlice.reducer;