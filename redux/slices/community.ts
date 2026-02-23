import { GroupProps } from '@mfc/components/community/GroupDetailPage'
import { RootState } from '../store'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface CommonState {
  myGroups: any
  groupDetail: GroupProps
  postIdUpdate: null | string | number
  postDetail: any
}

const initialState: CommonState = {
  myGroups: {},
  groupDetail: {
    groupId: '',
    groupName: '',
    bannerUrl: '',
    quantityMembers: 0,
    description: '',
    members: [],
    postPined: [],
  },
  postIdUpdate: null,
  postDetail: {},
}

export const commonSlices = createSlice({
  name: 'common',
  initialState,
  reducers: {
    setMyGroups: (state: RootState, action: PayloadAction<any>) => {
      state.myGroups = action.payload
    },
    setDetailGroup: (state: RootState, action: PayloadAction<any>) => {
      state.groupDetail = action.payload
    },
    setPostIdUpdate: (state: RootState, action: PayloadAction<any>) => {
      state.postIdUpdate = action.payload
    },
    setPostDetail: (state: RootState, action: PayloadAction<any>) => {
      state.postDetail = action.payload
    },
  },
})

// Action creators are generated for each case reducer function
export const { setMyGroups, setDetailGroup, setPostIdUpdate, setPostDetail } = commonSlices.actions

export default commonSlices.reducer
