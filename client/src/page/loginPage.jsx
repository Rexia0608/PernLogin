import React, { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import validation from "../utils/validation";

const Login = ({ setAuth }) => {
  const [invalidFiled, setInvalidFiled] = useState("");
  const [inputs, setInputs] = useState({
    email: "",
    password: "",
  });

  const { email, password } = inputs;

  const onChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const body = { email, password };
      if (!toast.isActive("checking-credentials")) {
        toast(`Checking Credentials ${email}`, {
          toastId: "checking-credentials",
        });
      }
      const { notValid } = await validation(inputs);
      if (Object.keys(notValid).length === 0) {
        const response = await axios.post(
          "http://localhost:3000/auth/login",
          body
        );
        if (response?.data?.token) {
          localStorage.setItem("token", response.data.token);
          setTimeout(async () => {
            setAuth(true);
          }, 1000);
        }
      } else {
        setTimeout(async () => {
          setInvalidFiled(notValid);
        }, 1000);
      }
    } catch (error) {
      console.error(error.message);
    }
  };

  return (
    <>
      <div className="d-flex justify-content-center mt-5">
        <form className="col-md-5">
          <h1 className="text-center">Login</h1>
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">
              Email address
            </label>
            <input
              onChange={(e) => onChange(e)}
              name="email"
              type="email"
              className="form-control"
            />
            {<div className="form-text text-danger">{invalidFiled.email}</div>}
          </div>
          <div className="mb-3">
            <label htmlFor="exampleInputPassword1" className="form-label">
              Password
            </label>
            <input
              onChange={(e) => onChange(e)}
              name="password"
              type="password"
              className="form-control"
            />
            {
              <div className="form-text text-danger">
                {invalidFiled.password}
              </div>
            }
          </div>
          <div className="d-grid mt-4">
            <button onClick={onSubmit} className="btn btn-primary">
              Submit
            </button>
            <a href="/register">Register</a>
            <ToastContainer />
          </div>
        </form>
      </div>
    </>
  );
};

export default Login;
