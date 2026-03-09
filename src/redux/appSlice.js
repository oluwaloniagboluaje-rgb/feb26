import { createSlice } from "@reduxjs/toolkit";

const appSlice = createSlice({
    name:"appslice",
    initialState:{
        firstName:"nimi",
        lastName:"",
        email:"",
        friends:['nony', 'cynthia', "mimi",]
    },

    reducers:{
        changeFirst:(state)=>{
            state.firstName = "Gold"
        },

        changeNameWithSome:(state, action)=>{
            state.firstName = action.payload
        }

    }
})





export default appSlice.reducer

export const {changeFirst, changeNameWithSome} = appSlice.actions