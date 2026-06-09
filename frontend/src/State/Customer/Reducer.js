import * as types from "./ActionType";
import {
  SUPPORT_REQUEST,
  SUPPORT_SUCCESS,
  SUPPORT_FAILURE,
  CLEAR_SUPPORT_ERROR,
  CLEAR_SUPPORT_MESSAGE,
} from "./ActionType";

const initialState = {
  profile: null,

  orders: [],
  plants: [],
  planters: [],
  seeds: [],
  message: null,
  loading: false,
  error: null,
};

export const customerReducer = (state = initialState, action) => {
  switch (action.type) {
    // REQUESTS
    case types.GET_PROFILE_REQUEST:
    case types.REGISTER_CUSTOMER_REQUEST:
    case types.UPDATE_CUSTOMER_REQUEST:
    case types.PLACE_ORDER_REQUEST:
    case types.GET_ORDERS_REQUEST:
    case types.GET_PLANTS_REQUEST:
    case types.GET_PLANTERS_REQUEST:
    case types.GET_SEEDS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

    // PROFILE
    case types.GET_PROFILE_SUCCESS:
    case types.UPDATE_CUSTOMER_SUCCESS:
      return {
        ...state,
        loading: false,
        profile: action.payload,
      };

    case types.REGISTER_CUSTOMER_SUCCESS:
      return {
        ...state,
        loading: false,
        profile: action.payload,
      };

    // ORDERS
    case types.PLACE_ORDER_SUCCESS:
      return {
        ...state,
        loading: false,
        orders: [...state.orders, action.payload],
      };

    case types.GET_ORDERS_SUCCESS:
      return {
        ...state,
        loading: false,
        orders: action.payload,
      };

    // PLANTS
    case types.GET_PLANTS_SUCCESS:
      return {
        ...state,
        loading: false,
        plants: action.payload,
      };

    // PLANTERS
    case types.GET_PLANTERS_SUCCESS:
      return {
        ...state,
        loading: false,
        planters: action.payload,
      };

    // SEEDS
    case types.GET_SEEDS_SUCCESS:
      return {
        ...state,
        loading: false,
        seeds: action.payload,
      };

    // FAILURES
    case types.GET_PROFILE_FAILURE:
    case types.REGISTER_CUSTOMER_FAILURE:
    case types.UPDATE_CUSTOMER_FAILURE:
    case types.PLACE_ORDER_FAILURE:
    case types.GET_ORDERS_FAILURE:
    case types.GET_PLANTS_FAILURE:
    case types.GET_PLANTERS_FAILURE:
    case types.GET_SEEDS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case SUPPORT_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case SUPPORT_SUCCESS:
      return {
        ...state,
        loading: false,
        message: action.payload,
        error: null,
      };

    case SUPPORT_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    case "CLEAR_SUPPORT_MESSAGE":
      return {
        ...state,
        message: null,
      };

    case "CLEAR_SUPPORT_ERROR":
      return {
        ...state,
        error: null,
      };

    default:
      return state;
  }
};
