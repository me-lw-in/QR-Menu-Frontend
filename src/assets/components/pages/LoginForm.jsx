import { Link, useNavigate } from "react-router-dom";
import "../styles/LoginForm.css";
import axios from "axios";
import { useForm } from "react-hook-form";
import { ENDPOINTS } from "../../../Api/api";
import { toast } from "react-toastify";
import Logo from "./Logo";

const LoginForm = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const API_URL = ENDPOINTS.login;

    try {
      const response = await axios.post(API_URL, data);
      const jwtToken = response.data.token;
      
      localStorage.setItem("jwtToken", jwtToken);
      localStorage.setItem("userName", data.phoneNumber);
      navigate("/home");
    } catch (error) {
      

      if (error.response) {
        // The request was made and the server responded with a status code
        // that falls out of the range of 2xx
        if (error.response.status === 401) {
          toast.error("Invalid credentials. Please try again.", {
            position: "top-right",
          });
        } else {
          toast.error("An unexpected error occurred. Please try again later.", {
            position: "top-right",
          });
        }
      } else if (error.request) {
        // The request was made but no response was received
        // (e.g., server is down)
        toast.error("An error occurred. Please try again.", {
          position: "top-right",
        });
      }
    }
  };

  return (
    <div className="main-login-container">
      <div className="login-wrapper">
        <Logo />
        <div className="login-page">
          <div className="login-page-container">
            <div className="login-page-data-container">
              <div className="heading-container">
                <div className="welcome-heading">Welcome Back</div>
                <div className="welcome-sub-heading">
                  Enter your credentials
                </div>
              </div>
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="credentials-container"
              >
                <div className="input-username">
                  <input
                    type="text"
                    placeholder="Phone Number or email"
                    {...register("phoneNumber", { required: true })}
                  />
                  {errors.phoneNumber && (
                    <span style={{ color: "red" }}>This field is required</span>
                  )}
                </div>
                <div className="input-password">
                  <input
                    type="password"
                    placeholder="Password"
                    {...register("password", { required: true })}
                  />
                  {errors.password && (
                    <span style={{ color: "red" }}>This field is required</span>
                  )}
                </div>
                <div className="forgot-and-remember-container">
                  <div className="rememberme-main-container">
                    <div className="remember-me-checkbox">
                      <input type="checkbox" name="" id="" />
                    </div>
                    <div className="remember-me">Remember me</div>
                  </div>
                  <div className="forgot-password">ForgotPassword?</div>
                </div>
                <div className="login-button-container">
                  <button type="submit" className="login-button">
                    <div className="login">
                      <div type="submit">Login</div>
                    </div>
                  </button>
                  <div className="signup-container cursor">
                    <span>
                      <Link to={"/signup"} className="black-visited-link">Don't have an account? Sign up</Link>
                    </span>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
