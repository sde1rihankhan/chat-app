import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
    name:"user",
    initialState:{
        userData:null,
        otherUser:null
    },
    reducers:{
        // reducers ka name setUserdata ab setUserdata funtion userdata ko change kare ga
        // state ka matlab hota hai ki userdata ke ander data hai us ko access karna
        // action agar setUserdata() ke ander koi data hai to us ko userData ke ander dalna
        setUserData:(state, action)=>{
            state.userData = action.payload.user
        },
        setOtherUser:(state, action)=>{
            state.otherUser = action.payload
        }
    }
})

export const {setUserData, setOtherUser} = userSlice.actions
export default userSlice.reducer