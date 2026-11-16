import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
    name:"user",
    initialState:{
        userData:null
        // profileData:null
    },
    reducers:{
        // reducers ka name setUserdata ab setUserdata funtion userdata ko change kare ga
        // state ka matlab hota hai ki userdata ke ander data hai us ko access karna
        // action agar setUserdata() ke ander koi data hai to us ko userData ke ander dalna
        setUserData:(state, action)=>{
            state.userData = action.payload.user
        }
    }
})

export const {setUserData} = userSlice.actions
export default userSlice.reducer