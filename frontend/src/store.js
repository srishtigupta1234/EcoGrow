import { legacy_createStore, combineReducers, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import authReducer from "./State/Auth/Reducer";
import { customerReducer } from "./State/Customer/Reducer";
import { adminReducer } from "./State/Admin/Reducer";

const rootReducer = combineReducers({
  auth: authReducer,
  customer: customerReducer,
  admin : adminReducer
});

export const store = legacy_createStore(
  rootReducer,
  applyMiddleware(thunk)
);