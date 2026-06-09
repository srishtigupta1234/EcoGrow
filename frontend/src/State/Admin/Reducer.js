import * as types from "./ActionType";

const initialState = {
  profile: null,

  plants: [],
  planters: [],
  seeds: [],
  customers: [],
  orders: [],

  // Support System
  supportMessages: [],
  pendingMessages: [],
  resolvedMessages: [],
  selectedMessage: null,
  replySuccessMessage: null,

  loading: false,
  error: null,
};

export const adminReducer = (state = initialState, action) => {
  switch (action.type) {
    // ================= REQUESTS =================

    case types.GET_ADMIN_PROFILE_REQUEST:
    case types.REGISTER_ADMIN_REQUEST:

    case types.GET_PLANTS_REQUEST:
    case types.GET_PLANTERS_REQUEST:
    case types.GET_SEEDS_REQUEST:

    case types.GET_CUSTOMERS_REQUEST:
    case types.GET_ORDERS_REQUEST:

    case types.GET_SUPPORTS_REQUEST:
    case types.GET_PENDING_SUPPORTS_REQUEST:
    case types.GET_RESOLVED_SUPPORTS_REQUEST:
    case types.GET_SUPPORT_REQUEST:
    case types.REPLY_SUPPORT_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

    // ================= PROFILE =================

    case types.GET_ADMIN_PROFILE_SUCCESS:
    case types.REGISTER_ADMIN_SUCCESS:
      return {
        ...state,
        loading: false,
        profile: action.payload,
      };

    // ================= PRODUCTS =================

    case types.GET_PLANTS_SUCCESS:
      return {
        ...state,
        loading: false,
        plants: action.payload,
      };

    case types.GET_PLANTERS_SUCCESS:
      return {
        ...state,
        loading: false,
        planters: action.payload,
      };

    case types.GET_SEEDS_SUCCESS:
      return {
        ...state,
        loading: false,
        seeds: action.payload,
      };

    // ================= CUSTOMERS =================

    case types.GET_CUSTOMERS_SUCCESS:
      return {
        ...state,
        loading: false,
        customers: action.payload,
      };

    // ================= ORDERS =================

    case types.GET_ORDERS_SUCCESS:
      return {
        ...state,
        loading: false,
        orders: action.payload,
      };

    // ================= SUPPORT =================

    case types.GET_SUPPORTS_SUCCESS:
      return {
        ...state,
        loading: false,
        supportMessages: action.payload,
      };

    case types.GET_PENDING_SUPPORTS_SUCCESS:
      return {
        ...state,
        loading: false,
        pendingMessages: action.payload,
      };

    case types.GET_RESOLVED_SUPPORTS_SUCCESS:
      return {
        ...state,
        loading: false,
        resolvedMessages: action.payload,
      };

    case types.GET_SUPPORT_SUCCESS:
      return {
        ...state,
        loading: false,
        selectedMessage: action.payload,
      };

    case types.REPLY_SUPPORT_SUCCESS:
      return {
        ...state,
        loading: false,
        replySuccessMessage: action.payload,
      };

    // ================= ADD =================

    case types.ADD_PLANT_SUCCESS:
      return {
        ...state,
        plants: [...state.plants, action.payload],
      };

    case types.ADD_PLANTER_SUCCESS:
      return {
        ...state,
        planters: [...state.planters, action.payload],
      };

    case types.ADD_SEED_SUCCESS:
      return {
        ...state,
        seeds: [...state.seeds, action.payload],
      };

    // ================= DELETE =================

    case types.DELETE_PLANT_SUCCESS:
      return {
        ...state,
        plants: state.plants.filter(
          (plant) => plant.id !== action.payload,
        ),
      };

    case types.DELETE_PLANTER_SUCCESS:
      return {
        ...state,
        planters: state.planters.filter(
          (planter) => planter.id !== action.payload,
        ),
      };

    case types.DELETE_SEED_SUCCESS:
      return {
        ...state,
        seeds: state.seeds.filter((seed) => seed.id !== action.payload),
      };

    case types.DELETE_CUSTOMER_SUCCESS:
      return {
        ...state,
        customers: state.customers.filter(
          (customer) => customer.customer_id !== action.payload,
        ),
      };

    // ================= FAILURES =================

    case types.GET_ADMIN_PROFILE_FAILURE:
    case types.REGISTER_ADMIN_FAILURE:

    case types.GET_PLANTS_FAILURE:
    case types.GET_PLANTERS_FAILURE:
    case types.GET_SEEDS_FAILURE:

    case types.GET_CUSTOMERS_FAILURE:
    case types.GET_ORDERS_FAILURE:

    case types.GET_SUPPORTS_FAILURE:
    case types.GET_PENDING_SUPPORTS_FAILURE:
    case types.GET_RESOLVED_SUPPORTS_FAILURE:
    case types.GET_SUPPORT_FAILURE:
    case types.REPLY_SUPPORT_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    case types.CLEAR_REPLY_SUCCESS:
      return {
        ...state,
        replySuccessMessage: null,
      };

    case types.CLEAR_SUPPORT_ERROR:
      return {
        ...state,
        error: null,
      };

    default:
      return state;
  }
};
