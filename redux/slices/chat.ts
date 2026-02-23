import {RootState} from "../store";
import {createSlice, PayloadAction} from "@reduxjs/toolkit";

export interface ChatState {
  messageDraft: any;
  newMessage: any;
}

const initialState: ChatState = {
  messageDraft: {},
  newMessage: {},
};

export const commonSlices = createSlice({
  name: "chat",
  initialState,
  reducers: {
    setMessageDraft: (state, action: PayloadAction<any>) => {
      state.messageDraft = action.payload;
    },
    setNewMessage: (state, action: PayloadAction<any>) => {
      state.newMessage = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const {
  setMessageDraft,
  setNewMessage
} = commonSlices.actions;

export default commonSlices.reducer;
