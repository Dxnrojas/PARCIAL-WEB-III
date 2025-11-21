import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type InitialState = {
    name: string;
    cargo: string;
};

//Estado inicial
const initialState: InitialState = {
    name: "",
    cargo: "",
};


export const authSlice = createSlice({
    name: "auth",
    initialState,

    reducers: {
        setNameState: (state, action: PayloadAction<string>) => {
            state.name = action.payload;
        },
         setCargoState: (state, action: PayloadAction<string>) => {
            state.cargo = action.payload;
        },
    },
});


export const {setNameState, setCargoState } = authSlice.actions;
export default authSlice.reducer;