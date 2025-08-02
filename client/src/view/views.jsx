import { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import axios from "axios";

// Page components
import LoginPage from "../page/loginPage";
import RegisterPage from "../page/registerPage";
import DashboardPage from "../page/dashboardPage";
import MaintenancePage from "../page/maintenancePage";

const Views = () => {
  const [isAuthenticated, setAuthenticated] = useState(false);
  const [isMaintenance, setIsMaintenance] = useState(false);

  const setAuth = (boolean) => {
    setAuthenticated(boolean);
  };

  async function isAuth() {
    try {
      const response = await axios.get("http://localhost:3000/auth/is-verify", {
        headers: {
          token: localStorage.token,
        },
      });

      if (response.status === 200) {
        setAuthenticated(response.data === true);
      }
    } catch (error) {
      if (error.response?.status === 503) {
        setIsMaintenance(true); // Backend is in maintenance
      } else {
        console.error("Auth error:", error.message);
      }
    }
  }

  useEffect(() => {
    isAuth();
  }, []);

  return (
    <Router>
      {isMaintenance ? (
        <Routes>
          {/* Display MaintenancePage for all routes */}
          <Route path="*" element={<MaintenancePage />} />
        </Routes>
      ) : (
        <Routes>
          <Route
            path="/"
            element={
              !isAuthenticated ? (
                <LoginPage setAuth={setAuth} />
              ) : (
                <Navigate to="/dashboard" />
              )
            }
          />
          <Route
            path="/login"
            element={
              !isAuthenticated ? (
                <LoginPage setAuth={setAuth} />
              ) : (
                <Navigate to="/dashboard" />
              )
            }
          />
          <Route
            path="/register"
            element={
              !isAuthenticated ? (
                <RegisterPage setAuth={setAuth} />
              ) : (
                <Navigate to="/dashboard" />
              )
            }
          />
          <Route
            path="/dashboard"
            element={
              isAuthenticated ? (
                <DashboardPage setAuth={setAuth} />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
        </Routes>
      )}
    </Router>
  );
};

export default Views;
