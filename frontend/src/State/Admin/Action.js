import api from "../../apiConfig/api";
import * as types from "./ActionType";

// ================= ADMIN PROFILE =================

export const getAdminProfile = () => async (dispatch) => {
  dispatch({ type: types.GET_ADMIN_PROFILE_REQUEST });

  try {
    const { data } = await api.get("/admin/profile");

    dispatch({
      type: types.GET_ADMIN_PROFILE_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: types.GET_ADMIN_PROFILE_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};

// ================= REGISTER ADMIN =================

export const registerAdmin = (adminData) => async (dispatch) => {
  dispatch({ type: types.REGISTER_ADMIN_REQUEST });

  try {
    const { data } = await api.post("/admin/register", adminData);

    dispatch({
      type: types.REGISTER_ADMIN_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: types.REGISTER_ADMIN_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};

// ================= PLANTERS =================

export const getPlanters = () => async (dispatch) => {
  dispatch({ type: types.GET_PLANTERS_REQUEST });

  try {
    const { data } = await api.get("/admin/planters");

    dispatch({
      type: types.GET_PLANTERS_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: types.GET_PLANTERS_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};

export const addPlanter = (planter) => async (dispatch) => {
  dispatch({ type: types.ADD_PLANTER_REQUEST });

  try {
    const { data } = await api.post("/admin/planters", planter);

    dispatch({
      type: types.ADD_PLANTER_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: types.ADD_PLANTER_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};

export const updatePlanter = (planter) => async (dispatch) => {
  dispatch({ type: types.UPDATE_PLANTER_REQUEST });

  try {
    const { data } = await api.put("/admin/planters", planter);

    dispatch({
      type: types.UPDATE_PLANTER_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: types.UPDATE_PLANTER_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};

export const deletePlanter = (id) => async (dispatch) => {
  dispatch({ type: types.DELETE_PLANTER_REQUEST });

  try {
    await api.delete(`/admin/planters/${id}`);

    dispatch({
      type: types.DELETE_PLANTER_SUCCESS,
      payload: id,
    });
  } catch (error) {
    dispatch({
      type: types.DELETE_PLANTER_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};

// Plants

export const getPlants = () => async (dispatch) => {
  dispatch({ type: types.GET_PLANTS_REQUEST });

  try {
    const { data } = await api.get("/admin/plants");

    dispatch({
      type: types.GET_PLANTS_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: types.GET_PLANTS_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};

export const addPlant = (plant) => async (dispatch) => {
  dispatch({ type: types.ADD_PLANT_REQUEST });

  try {
    const { data } = await api.post("/admin/plants", plant);

    dispatch({
      type: types.ADD_PLANT_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: types.ADD_PLANT_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};

export const updatePlant = (plant) => async (dispatch) => {
  dispatch({ type: types.UPDATE_PLANT_REQUEST });

  try {
    const { data } = await api.put("/admin/plants", plant);

    dispatch({
      type: types.UPDATE_PLANT_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: types.UPDATE_PLANT_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};

export const deletePlant = (id) => async (dispatch) => {
  dispatch({ type: types.DELETE_PLANT_REQUEST });

  try {
    await api.delete(`/admin/plants/${id}`);

    dispatch({
      type: types.DELETE_PLANT_SUCCESS,
      payload: id,
    });
  } catch (error) {
    dispatch({
      type: types.DELETE_PLANT_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};

// Seeds

export const getSeeds = () => async (dispatch) => {
  dispatch({ type: types.GET_SEEDS_REQUEST });

  try {
    const { data } = await api.get("/admin/seeds");

    dispatch({
      type: types.GET_SEEDS_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: types.GET_SEEDS_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};

export const addSeed = (seed) => async (dispatch) => {
  dispatch({ type: types.ADD_SEED_REQUEST });

  try {
    const { data } = await api.post("/admin/seeds", seed);

    dispatch({
      type: types.ADD_SEED_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: types.ADD_SEED_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};

export const updateSeed = (seed) => async (dispatch) => {
  dispatch({ type: types.UPDATE_SEED_REQUEST });

  try {
    const { data } = await api.put("/admin/seeds", seed);

    dispatch({
      type: types.UPDATE_SEED_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: types.UPDATE_SEED_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};

export const deleteSeed = (id) => async (dispatch) => {
  dispatch({ type: types.DELETE_SEED_REQUEST });

  try {
    await api.delete(`/admin/seeds/${id}`);

    dispatch({
      type: types.DELETE_SEED_SUCCESS,
      payload: id,
    });
  } catch (error) {
    dispatch({
      type: types.DELETE_SEED_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};

// Customers

export const getCustomers = () => async (dispatch) => {
  dispatch({ type: types.GET_CUSTOMERS_REQUEST });

  try {
    const { data } = await api.get("/admin/customers");

    dispatch({
      type: types.GET_CUSTOMERS_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: types.GET_CUSTOMERS_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};

export const deleteCustomer = (id) => async (dispatch) => {
  dispatch({ type: types.DELETE_CUSTOMER_REQUEST });

  try {
    await api.delete(`/admin/customers/${id}`);

    dispatch({
      type: types.DELETE_CUSTOMER_SUCCESS,
      payload: id,
    });
  } catch (error) {
    dispatch({
      type: types.DELETE_CUSTOMER_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};

// Orders

export const getOrders = () => async (dispatch) => {
  dispatch({ type: types.GET_ORDERS_REQUEST });

  try {
    const { data } = await api.get("/admin/orders");

    dispatch({
      type: types.GET_ORDERS_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: types.GET_ORDERS_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};

export const getAllSupportMessages = () => async (dispatch) => {
  dispatch({ type: types.GET_SUPPORTS_REQUEST });

  try {
    const { data } = await api.get("/admin/support/all");

    dispatch({
      type: types.GET_SUPPORTS_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: types.GET_SUPPORTS_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};

// ================= PENDING =================

export const getPendingSupportMessages = () => async (dispatch) => {
  dispatch({ type: types.GET_PENDING_SUPPORTS_REQUEST });

  try {
    const { data } = await api.get("/admin/support/pending");

    dispatch({
      type: types.GET_PENDING_SUPPORTS_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: types.GET_PENDING_SUPPORTS_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};

// ================= RESOLVED =================

export const getResolvedSupportMessages = () => async (dispatch) => {
  dispatch({ type: types.GET_RESOLVED_SUPPORTS_REQUEST });

  try {
    const { data } = await api.get("/admin/support/resolved");

    dispatch({
      type: types.GET_RESOLVED_SUPPORTS_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: types.GET_RESOLVED_SUPPORTS_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};

// ================= SINGLE TICKET =================

export const getSupportById = (id) => async (dispatch) => {
  dispatch({ type: types.GET_SUPPORT_REQUEST });

  try {
    const { data } = await api.get(`/admin/support/${id}`);

    dispatch({
      type: types.GET_SUPPORT_SUCCESS,
      payload: data,
    });

    return data; // IMPORTANT
  } catch (error) {
    dispatch({
      type: types.GET_SUPPORT_FAILURE,
      payload:
        error.response?.data?.message ||
        error.message,
    });

    return null;
  }
};

// ================= REPLY =================

export const replyToSupport =
  (supportId, replyMessage) => async (dispatch) => {
    dispatch({ type: types.REPLY_SUPPORT_REQUEST });

    try {
      const { data } = await api.post("/admin/support/reply", {
        supportId,
        replyMessage,
      });

      dispatch({
        type: types.REPLY_SUPPORT_SUCCESS,
        payload: data.message,
      });

      dispatch(getSupportById(supportId));
      dispatch(getAllSupportMessages());

      return {
        success: true,
      };
    } catch (error) {
      dispatch({
        type: types.REPLY_SUPPORT_FAILURE,
        payload: error.response?.data?.message || error.message,
      });

      return {
        success: false,
      };
    }
  };