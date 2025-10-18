import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Provider } from "react-redux";
import { ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import { store } from "./store";
import theme from "./utils/theme";
import Layout from "./components/Layout/Layout";
import Dashboard from "./pages/Dashboard/DashboardSimple";
import Orders from "./pages/Orders/OrdersClean";

// Mock authentication - in real app, this would come from auth state
const isAuthenticated = true;

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
          {isAuthenticated ? (
            <Layout>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/orders" element={<Orders />} />
                <Route
                  path="/products"
                  element={<div>Products Page (Coming Soon)</div>}
                />
                <Route
                  path="/customers"
                  element={<div>Customers Page (Coming Soon)</div>}
                />
                <Route
                  path="/marketing"
                  element={<div>Marketing Page (Coming Soon)</div>}
                />
                <Route
                  path="/analytics"
                  element={<div>Analytics Page (Coming Soon)</div>}
                />
                <Route
                  path="/settings"
                  element={<div>Settings Page (Coming Soon)</div>}
                />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Layout>
          ) : (
            <Routes>
              <Route
                path="/login"
                element={<div>Login Page (Coming Soon)</div>}
              />
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          )}
        </Router>
      </ThemeProvider>
    </Provider>
  );
}

export default App;
