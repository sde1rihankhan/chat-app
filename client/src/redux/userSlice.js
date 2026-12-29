import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: {
    userData: null,
    otherUser: [],
    selectedUser: null,
    socket: null,
    onlineUsers: null,
    searchData: null,
  },
  reducers: {
    // reducers ka name setUserdata ab setUserdata funtion userdata ko change kare ga
    // state ka matlab hota hai ki userdata ke ander data hai us ko access karna
    // action agar setUserdata() ke ander koi data hai to us ko userData ke ander dalna
    // setUserData:(state, action)=>{
    //     state.userData = action.payload.user
    // },
    setUserData: (state, action) => {
      state.userData = action.payload?.user ?? action.payload ?? null;
    },

    setOtherUser: (state, action) => {
      state.otherUser = action.payload ?? [];
    },

    setSelectedUser: (state, action) => {
      state.selectedUser = action.payload;
    },

    setSocket: (state, action) => {
      state.socket = action.payload;
    },

    setOnlineUsers: (state, action) => {
      state.onlineUsers = action.payload;
    },

    setSearchData: (state, action) => {
      state.searchData = action.payload;
    },
  },
});

export const {
  setUserData,
  setOtherUser,
  setSelectedUser,
  setSocket,
  setOnlineUsers,
  setSearchData,
} = userSlice.actions;
export default userSlice.reducer;
