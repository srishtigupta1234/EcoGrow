import {
  LOGIN_REQUEST,
  LOGIN_SUCCESS,
  LOGIN_FAILURE,
  LOGOUT,
  REGISTER_REQUEST,
  REGISTER_SUCCESS,
  REGISTER_FAILURE,
  GET_PROFILE_REQUEST,
  GET_PROFILE_SUCCESS,
  GET_PROFILE_FAILURE,
} from "./ActionType";

import api from "../../apiConfig/api";


// ================= LOGIN ACTION =================
export const login = (email, password, type) => async (dispatch) => {
  dispatch({ type: LOGIN_REQUEST });

  try {
    const response = await api.post("/auth/login", {
      email,
      password,
      type,
    });

    const token = response.data.token;

    // Save token and explicit user type to localStorage
    localStorage.setItem("jwt", token);
    localStorage.setItem("userType", type); 

    const endpoint = type === "Admin" ? "/admin/profile" : "/customer/profile";
    const profileResponse = await api.get(endpoint);

    localStorage.setItem("user", JSON.stringify(profileResponse.data));

    dispatch({
      type: LOGIN_SUCCESS,
      payload: {
        token,
        userType: type, // Passed to reducers if needed
      },
    });

    dispatch({
      type: GET_PROFILE_SUCCESS,
      payload: profileResponse.data,
    });

  } catch (err) {
    dispatch({
      type: LOGIN_FAILURE,
      payload: err.response?.data?.message || "Login Failed",
    });
  }
};

// ================= LOGOUT ACTION =================
export const logout = () => (dispatch) => {
  localStorage.removeItem("jwt");
  localStorage.removeItem("user");
  localStorage.removeItem("userType"); // ✅ Cleaning up type key on logout

  dispatch({
    type: LOGOUT,
  });
};

// ================= REGISTER ACTION =================
export const register = (userData) => async (dispatch) => {
  dispatch({ type: REGISTER_REQUEST });

  try {
    // Register user
    await api.post("/auth/customers/register", userData);

    // Auto Login defaults to type "Customer"
    const loginResponse = await api.post("/auth/login", {
      email: userData.email,
      password: userData.password,
      type: "Customer",
    });

    const token = loginResponse.data.token;

    localStorage.setItem("jwt", token);
    localStorage.setItem("userType", "Customer"); // ✅ Automatically set for registered users

    // Get Profile
    const profileResponse = await api.get("/customer/profile");

    localStorage.setItem("user", JSON.stringify(profileResponse.data));

    幕dispatch({
      type: REGISTER_SUCCESS,
      payload: profileResponse.data,
    });

    dispatch({
      type: LOGIN_SUCCESS,
      payload: { token, userType: "Customer" },
    });

    dispatch({
      type: GET_PROFILE_SUCCESS,
      payload: profileResponse.data,
    });

    return { success: true };
  } catch (err) {
    dispatch({
      type: REGISTER_FAILURE,
      payload: err.response?.data?.message || "Registration Failed",
    });

    return { success: false };
  }
};

// ================= GET PROFILE ACTION =================
export const getProfile = (type) => async (dispatch) => {
  dispatch({ type: GET_PROFILE_REQUEST });

  try {
    // If explicit type parameter isn't passed, fall back to the stored value safely
    const activeType = type || localStorage.getItem("userType");
    const endpoint = activeType === "Admin" ? "/admin/profile" : "/customer/profile";

    console.log("Calling:", endpoint);
    const response = await api.get(endpoint);

    console.log("Profile Response:", response.data);
    localStorage.setItem("user", JSON.stringify(response.data));

    dispatch({
      type: GET_PROFILE_SUCCESS,
      payload: response.data,
    });
  } catch (err) {
    console.log("Profile Error:", err);

    dispatch({
      type: GET_PROFILE_FAILURE,
      payload: err.response?.data?.message || "Failed to fetch profile",
    });
  }
};