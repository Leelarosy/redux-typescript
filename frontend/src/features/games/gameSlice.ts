import 
{ createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { Game } from "../../interfaces/Game";
import axios from "axios";
interface GameState{
    games:Game[] | null;
    loading:boolean;
    singleGame:Game | null;
}

const initialState:GameState={
    games:[],
    loading:false,
    singleGame:null
}
//Slice
//Actions
export const getGames = createAsyncThunk<Game[]>(
    "games/getGames",
    async(_,thunkAPI)=>{
        try {
            const response = await axios.get("http://localhost:8080/api/games");
            return response.data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error);
        }
    }
)

export const createGame = createAsyncThunk<Game, Object>(
    "games/createGame",
    async(data, thunkAPI)=>{
        try {
            const response = await axios.post("http://localhost:8080/api/games", data);
            thunkAPI.dispatch(getGames());
            return response.data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error);
        }
    }
)
//Reducers

export const gameSlice = createSlice({
    name:"games",
    initialState,
    reducers:{
        setGame(state, action:PayloadAction<Game[]>){
            state.games=action.payload;
        }
    },
     extraReducers:(builder)=>{
            builder.addCase(getGames.pending,(state)=>{
                state.loading=true;
            });
            builder.addCase(getGames.fulfilled,(state,action:PayloadAction<Game[]>)=>{
                state.loading=false;
                state.games=action.payload;
            });
            builder.addCase(getGames.rejected,(state)=>{
                state.loading=false;
            });
        }
})
//Async Thunks

export const {setGame} = gameSlice.actions;
export default gameSlice.reducer;