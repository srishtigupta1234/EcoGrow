import api from "../../apiConfig/api";

import {
  GET_PROFILE_REQUEST,
  GET_PROFILE_SUCCESS,
  GET_PROFILE_FAILURE,
  REGISTER_CUSTOMER_REQUEST,
  REGISTER_CUSTOMER_SUCCESS,
  REGISTER_CUSTOMER_FAILURE,
  UPDATE_CUSTOMER_REQUEST,
  UPDATE_CUSTOMER_SUCCESS,
  UPDATE_CUSTOMER_FAILURE,
  PLACE_ORDER_REQUEST,
  PLACE_ORDER_SUCCESS,
  PLACE_ORDER_FAILURE,
  GET_ORDERS_REQUEST,
  GET_ORDERS_SUCCESS,
  GET_ORDERS_FAILURE,
  GET_PLANTS_REQUEST,
  GET_PLANTS_SUCCESS,
  GET_PLANTS_FAILURE,
  GET_PLANTERS_REQUEST,
  GET_PLANTERS_SUCCESS,
  GET_PLANTERS_FAILURE,
  GET_SEEDS_REQUEST,
  GET_SEEDS_SUCCESS,
  GET_SEEDS_FAILURE,
  SUPPORT_REQUEST,
  SUPPORT_SUCCESS,
  SUPPORT_FAILURE,
} from "./ActionType";

// ================= PROFILE =================

export const getProfile = () => async (dispatch) => {
  dispatch({ type: GET_PROFILE_REQUEST });

  try {
    const { data } = await api.get("/customer/profile");

    dispatch({
      type: GET_PROFILE_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: GET_PROFILE_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};

// ================= REGISTER =================

export const registerCustomer = (customerData) => async (dispatch) => {
  dispatch({ type: REGISTER_CUSTOMER_REQUEST });

  try {
    const { data } = await api.post("/customer/register", customerData);

    dispatch({
      type: REGISTER_CUSTOMER_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: REGISTER_CUSTOMER_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};

// ================= UPDATE CUSTOMER =================
export const updateCustomer =
  (customerId, customerData) => async (dispatch) => {
    dispatch({ type: UPDATE_CUSTOMER_REQUEST });

    try {
      // Passes the entire combined profile data + customer_address nesting parameters
      const { data } = await api.put(
        `/customer/update/${customerId}`,
        customerData,
      );

      // Sync up updated details in local storage session safely to ensure persistence on reload
      localStorage.setItem("user", JSON.stringify(data));

      dispatch({
        type: UPDATE_CUSTOMER_SUCCESS,
        payload: data,
      });

      return { success: true };
    } catch (error) {
      dispatch({
        type: UPDATE_CUSTOMER_FAILURE,
        payload: error.response?.data?.message || error.message,
      });

      return { success: false };
    }
  };
export const placeOrder = (orderData, customerId) => async (dispatch) => {
  dispatch({ type: PLACE_ORDER_REQUEST });

  console.log("API CALLED"); // 🔥 ADD THIS

  try {
    const { data } = await api.post(
      `/customer/orders/${customerId}`,
      orderData
    );

    console.log("API SUCCESS", data); // 🔥

    dispatch({
      type: PLACE_ORDER_SUCCESS,
      payload: data,
    });

    return { success: true, data };
  } catch (error) {
    console.log("API ERROR", error); // 🔥

    dispatch({
      type: PLACE_ORDER_FAILURE,
      payload: error.message,
    });

    return { success: false, error };
  }
};
// ================= GET ORDERS =================


export const getOrders = (customerId) => async (dispatch) => {
  dispatch({ type: GET_ORDERS_REQUEST });

  try {
    const { data } = await api.get(
      `/customer/orders/customer/${customerId}`
    );

    dispatch({
      type: GET_ORDERS_SUCCESS,
      payload: data,
    });

    return {
      success: true,
      data,
    };
  } catch (error) {
    dispatch({
      type: GET_ORDERS_FAILURE,
      payload: error.response?.data?.message || error.message,
    });

    return {
      success: false,
      error,
    };
  }
};
// ================= GET PLANTS =================

export const getPlants = () => async (dispatch) => {
  dispatch({ type: GET_PLANTS_REQUEST });

  try {
    const { data } = await api.get("/customer/plants");

    dispatch({
      type: GET_PLANTS_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: GET_PLANTS_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};

// ================= GET PLANTERS =================

export const getPlanters = () => async (dispatch) => {
  dispatch({ type: GET_PLANTERS_REQUEST });

  try {
    const { data } = await api.get("/customer/planters");

    dispatch({
      type: GET_PLANTERS_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: GET_PLANTERS_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};

// ================= GET SEEDS =================

export const getSeeds = () => async (dispatch) => {
  dispatch({ type: GET_SEEDS_REQUEST });

  try {
    const { data } = await api.get("/customer/seeds");

    dispatch({
      type: GET_SEEDS_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: GET_SEEDS_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};
// ================= GET PRODUCT BY ID =================

export const getProductById = (type, id) => async () => {
  try {
    let endpoint = "";

    switch (type) {
      case "plant":
        endpoint = `/customer/plants/${id}`;
        break;

      case "planter":
        endpoint = `/customer/planters/${id}`;
        break;

      case "seed":
        endpoint = `/customer/seeds/${id}`;
        break;

      default:
        throw new Error("Invalid product type");
    }

    const { data } = await api.get(endpoint);

    return {
      success: true,
      data,
    };
  } catch (error) {
    return {
      success: false,
      error,
    };
  }
};
export const sendSupportMessage = (data) => async (dispatch) => {
  dispatch({ type: SUPPORT_REQUEST });

  try {
    const { data: res } = await api.post("/support/contact", data);

    dispatch({
      type: SUPPORT_SUCCESS,
      payload: res,
    });
  } catch (error) {
    dispatch({
      type: SUPPORT_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};
