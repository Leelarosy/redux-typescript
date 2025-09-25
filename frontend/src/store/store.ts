import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector, TypedUseSelectorHook } from "react-redux";
import gamesReducer from "../features/games/gameSlice";
export const store = configureStore({
    reducer:{
        games:gamesReducer
    }
})

export type RootState=ReturnType<typeof store.getState>
export type AddDispatch=typeof store.dispatch

export const useAppDispatch = () => useDispatch<AddDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;