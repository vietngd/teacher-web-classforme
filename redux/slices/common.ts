import { RootState } from "../store";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Lesson } from "@mfc/helpers/interfaces/Lesson";
import { IEvent } from "@mfc/helpers/interfaces/event";

export interface CommonState {
  locale: string;
  isLoading: boolean;
  loadingProfileFirst: boolean;
  isContractRequired: boolean;
  toast: {
    duration?: number;
    type?: string;
    show: boolean;
    title?: string;
    message: string;
  };
  profile: any;
  isMenuOpen: boolean;
  isNotFound: boolean;
  audioPlaying: string | number;
  events: IEvent[];
  lessons: Lesson[];
  users: any[];
}

const initialState: CommonState = {
  locale: "en-US",
  isLoading: false,
  loadingProfileFirst: true,
  isContractRequired: false,
  toast: {
    duration: 3000,
    show: false,
    message: "",
  },
  profile: {},
  isMenuOpen: false,
  isNotFound: false,
  audioPlaying: "",
  events: [],
  lessons: [],
  users: [],
};
export const formatNumber = (number: string | number) => {
  const priceStr = String(number);
  // Use regular expression to match groups of 3 digits
  const regex = /(\d{1,3})(?=(\d{3})+(?!\d))/g;

  // Replace each group with the group followed by a period
  return priceStr.replace(regex, "$1,");
};
export const commonSlices = createSlice({
  name: "common",
  initialState,
  reducers: {
    setLoading: (state: RootState, action: PayloadAction<any>) => {
      state.isLoading = action.payload;
    },
    setLoadingProfileFirst: (state: RootState, action: PayloadAction<any>) => {
      state.loadingProfileFirst = action.payload;
    },
    setMenu: (state: RootState, action: PayloadAction<any>) => {
      state.isMenuOpen = action.payload;
    },
    setToast: (
      state,
      action: PayloadAction<{
        title?: string;
        message: string;
        show: boolean;
        duration?: number;
        type?: "success" | "error";
      }>
    ) => {
      state.toast = { ...initialState.toast, ...action.payload };
    },
    setProfile: (state: RootState, action: PayloadAction<any>) => {
      state.profile = action.payload;
    },
    setNotFound: (state: RootState, action: PayloadAction<boolean>) => {
      state.isNotFound = action.payload;
    },
    setAudioPlaying: (
      state: RootState,
      action: PayloadAction<string | number>
    ) => {
      state.audioPlaying = action.payload;
    },
    setEventList: (state: RootState, action: PayloadAction<IEvent[]>) => {
      state.events = action.payload;
    },
    setLessonList: (state: RootState, action: PayloadAction<Lesson[]>) => {
      state.lessons = action.payload;
    },
    setUsers: (state, action: PayloadAction<any[]>) => {
      state.users = [...state.users, ...action.payload];
    },
    setIsContractRequired: (state, action: PayloadAction<boolean>) => {
      state.isContractRequired = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const {
  setLoading,
  setLoadingProfileFirst,
  setToast,
  setProfile,
  setMenu,
  setIsContractRequired,
  setNotFound,
  setAudioPlaying,
  setEventList,
  setLessonList,
  setUsers,
} = commonSlices.actions;

export default commonSlices.reducer;
