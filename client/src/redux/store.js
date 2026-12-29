import {configureStore} from "@reduxjs/toolkit"
import userSlice from "./userSlice.js"
import messageSlice from './messagesSlice.js'

export const store = configureStore({
    reducer:{
        user:userSlice,
        message:messageSlice
    }
})