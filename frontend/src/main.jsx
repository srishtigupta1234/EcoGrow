import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

import Home from "./Pages/Home/Home";
import About from "./Pages/About/About";
import Contact from "./Pages/Contact/Contact";
import App from "./App";
import UserDashboard from "./Features/Customer/UserDashboard";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { Provider } from "react-redux";
import { store } from "./store";

import ProductPage from "./Pages/Product/ProductPage";
import CheckoutPage from "./Pages/Checkout/CheckoutPage";
import OrderSuccessPage from "./Pages/OrderSuccess/OrderSuccess";
import Login from "./Auth/Login";
import Register from "./Auth/Register";
import DiagnosticPage from "./Pages/Diagnostic/DiagnosticPage";
import { Toaster } from "react-hot-toast";
import EcoGrowAdmin from "./Features/Admin/AdminDashboard";
import Profile from "./Pages/Profile/Profile";
import MainLayout from "./Layout/MainLayout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
      { path: "products", element: <ProductPage /> },
      { path: "dashboard", element: <UserDashboard /> },
      { path: "order-success", element: <OrderSuccessPage /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "checkout/:type/:id", element: <CheckoutPage /> },
      { path: "diagnostic", element: <DiagnosticPage /> },
      { path: "admin-dashboard", element: <EcoGrowAdmin /> },
      { path: "profile", element: <Profile /> },
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <Provider store={store}>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
        }}
      />
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>,
);
