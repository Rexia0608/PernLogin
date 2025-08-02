import React, { useState, useEffect } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Dashboard = ({ setAuth }) => {
  const [name, setName] = useState("");

  async function getName() {
    try {
      // Pass the token from localStorage
      const response = await axios.get("http://localhost:3000/dashboard/", {
        headers: {
          token: localStorage.token,
        },
      });
      setName(response.data.user_name);
    } catch (error) {
      console.error(error.message);
    }
  }

  useEffect(() => {
    getName();
  }, []);

  const logout = (e) => {
    e.preventDefault();
    toast(`logging out ${name}`);
    setTimeout(() => {
      localStorage.removeItem("token");
      setAuth(false);
    }, 2000);
  };

  return (
    <>
      <h1>Dashboard {name}</h1>
      <button onClick={logout} className="btn btn-danger">
        Logout
      </button>
      <ToastContainer />
    </>
  );
};

export default Dashboard;
