import { combineReducers } from "redux";
import common from "./common";
import chat from "@mfc/redux/slices/chat";
import community from "./community";

const rootReducer: any = combineReducers({
  common,
  chat,
  community,
});

export default rootReducer;
