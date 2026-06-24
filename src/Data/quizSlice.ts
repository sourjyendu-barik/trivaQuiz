import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
export const asyncQuizData = createAsyncThunk(
  "quizData/fetchQuizData",
  async () => {
    const response = await axios.get(
      "https://opentdb.com/api.php?amount=20&category=18&difficulty=hard&type=multiple",
    );
    return response.data;
  },
);
interface quizSliceType {
  data: any[];
  error: string | null;
  status: "idle" | "loading" | "error" | "success";
}
const initialState: quizSliceType = {
  data: [],
  error: null,
  status: "idle",
};
const quizdata = createSlice({
  name: "quizdata",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(asyncQuizData.pending, (state) => {
        state.status = "loading";
      })
      .addCase(asyncQuizData.rejected, (state, action) => {
        state.status = "error";
        state.error = action.error.message ?? null;
      })
      .addCase(asyncQuizData.fulfilled, (state, action) => {
        state.data = action.payload.results;
        state.status = "success";
      });
  },
});

export default quizdata.reducer;
