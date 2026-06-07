import type { PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

interface AuthState{
    token: string | null;
    isAunthenticate:boolean;
}

const initialState:AuthState={
    token:localStorage.getItem("token"),
    isAunthenticate:!!localStorage.getItem("token")
}

const authSlice=createSlice({
    name:"auth",
    initialState,
    reducers:{
        loginSuccess:(
            state,
            action:PayloadAction<string>
        )=>{
            state.token=action.payload;
            state.isAunthenticate=true;
        },

        logout:(state)=>{
            localStorage.removeItem("token");

            state.token=null;
            state.isAunthenticate=false;
        }
    }
});

export const {loginSuccess,logout}=authSlice.actions;
export default authSlice.reducer;