import React, { useRef, useState } from "react";
import "../styles/SignupForm.css";
import Logo from "./Logo";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { ToastContainer, toast } from "react-toastify";
import { ENDPOINTS } from "../../../Api/api";
import axios from "axios";

const SignupForm = () => {
  const navigate = useNavigate();
  const [isOtpVerified, setisOtpVerified] = useState(false);
  const [isConfirmFocused, setisConfirmFocused] = useState(false);
  const [isMatch, setisMatch] = useState(false);
  const [otp, setotp] = useState(["", "", "", ""]);
  const otpRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];
  const [isOtpSent, setisOtpSent] = useState(false);
  const [step, setstep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    restoName: "",
    type: "",
    location: "",
    email: "",
    phoneNumber: "",
    otp: "",
    password: "",
    confirmPassword: "",
  });

  const handleCreateAccount = async () => {
    const CREATE_ACC_URL = ENDPOINTS.createAccount;
    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim() === "" ? null : formData.email.trim(),
      phoneNumber: formData.phoneNumber.trim(),
      password: formData.password.trim(),
      restaurantName: formData.restoName.trim(),
      type: formData.type.trim(),
      restaurantAddress: formData.location.trim(),
    };

    try {
      const response = await axios.post(CREATE_ACC_URL, payload);

      localStorage.setItem("jwtToken", response.data.token);
      localStorage.setItem("restaurantId", response.data.profile.restaurantId);
      localStorage.setItem("userName", formData.phoneNumber);

      toast.success("Account created successfully");
      setTimeout(() => {
        navigate("/home");
      }, 2000);
    } catch (error) {
      toast.error(error.response.data);
    }
  };

  const isFirstPageFormValid =
    formData.name.trim() !== "" &&
    formData.restoName.trim() !== "" &&
    formData.type.trim() !== "" &&
    formData.location.trim() !== "";

  const isSecondPageFormValid =
    formData.phoneNumber.trim() !== "" &&
    formData.phoneNumber.length === 10 &&
    isOtpVerified &&
    formData.password.trim() !== "" &&
    formData.confirmPassword.trim() !== "" &&
    formData.password === formData.confirmPassword;

  const isOtpComplete = otp.every((digit) => digit !== "");

  const handleVerifyOtp = async () => {
    const userEnteredOtp = otp.join("");
    const url = ENDPOINTS.verifyOtp;
    try {
      const response = await axios.post(url, {
        phoneNumber: formData.phoneNumber.trim(),
        otp: userEnteredOtp,
      });

      toast.success(response.data);
      setisOtpVerified(true);
    } catch (error) {
      toast.error(error.response.data);
    }
  };

  const handleConfirmBlur = () => {
    setisConfirmFocused(false);
    setisMatch(false);
  };

  const handleConfirmFocus = () => {
    setisConfirmFocused(true);
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData("Text").replace(/\D/g, "");
    if (pasteData.length !== otp.length) return;
    const newOtp = pasteData.split("");
    setotp(newOtp);
    otpRefs[otpRefs.length - 1].current.focus();
  };

  const handleOtpKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      const newOtp = [...otp];
      if (newOtp[index] != "") {
        newOtp[index] = "";
        setotp(newOtp);
      } else if (index > 0) {
        otpRefs[index - 1].current.focus();
        newOtp[index - 1] = "";
        setotp(newOtp);
      }
    }
  };

  const handleOtpChange = (e, index) => {
    const value = e.target.value.replace(/\D/g, "");
    if (!value) {
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = value;
    setotp(newOtp);

    if (index < otpRefs.length - 1) {
      otpRefs[index + 1].current.focus();
    }
  };

  const handleOtpRequest = async () => {
    const url = ENDPOINTS.requestOtp;
    try {
      const response = await axios.post(url, {
        phoneNumber: formData.phoneNumber.trim(),
        purpose: "REGISTER",
      });
      toast.success(response.data);
      setisOtpSent(true);

      setTimeout(() => {
        otpRefs[0].current.focus();
      }, 0);
    } catch (error) {
      if (error.response.status != 200) {
        toast.error(error.response.data);
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phoneNumber") {
      const numericValue = e.target.value.replace(/\D/g, "");
      setFormData({ ...formData, [name]: numericValue });
    } else {
      setFormData({ ...formData, [name]: value });
      if (name === "confirmPassword" && isConfirmFocused) {
        setisMatch(value !== formData.password && value.length >= 0);
      }
    }
  };

  const handleNext = (e) => {
    if (
      formData.name &&
      formData.restoName &&
      formData.type &&
      formData.location
    ) {
      setIsNextClicked(!isNextClicked);
      setstep(2);
    } else {
      toast.error("Please fill all required fields");
    }
  };

  const handleBack = () => {
    setIsNextClicked(!isNextClicked);
    setstep(1);
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [isNextClicked, setIsNextClicked] = useState(false);

  const handleNextFields = () => {
    setIsNextClicked(!isNextClicked);
  };
  return (
    <>
      <ToastContainer />
      <div className="signup-wrapper">
        <Logo />
        <div className="signup-form-container">
          <div className="signup-form">
            {isNextClicked ? (
              <div className="heading-container">
                <span className="main-heading">Secure your account</span>
                <span className="sub-heading">
                  One last step to finish signing up.
                </span>
              </div>
            ) : (
              <div className="heading-container">
                <span className="main-heading">Set Up Your Profile</span>
                <span className="sub-heading">
                  Tell us about you and your restaurant.
                </span>
              </div>
            )}

            <div className="input-container">
              {isNextClicked ? (
                <>
                  <div className="first-grp">
                    {!isOtpVerified && (
                      <div className="input-group">
                        <input
                          value={formData.phoneNumber}
                          name="phoneNumber"
                          className="phone-input"
                          inputMode="numeric"
                          type="tel"
                          placeholder="Enter your phone number (eg., 9922553311)"
                          maxLength={10}
                          onChange={handleChange}
                        />
                        {formData.phoneNumber.length === 10 && (
                          <button
                            className="send-otp-button cursor"
                            onClick={handleOtpRequest}
                          >
                            Send Otp
                          </button>
                        )}
                      </div>
                    )}
                    {isOtpSent && !isOtpVerified && (
                      <div className="input-box otp-verify-container">
                        <div className="otp-container">
                          {otp.map((value, index) => (
                            <input
                              key={index}
                              maxLength={1}
                              value={value}
                              ref={otpRefs[index]}
                              onChange={(e) => {
                                handleOtpChange(e, index);
                              }}
                              onPaste={handlePaste}
                              onKeyDown={(e) => handleOtpKeyDown(e, index)}
                              type="text"
                              inputMode="numeric"
                            />
                          ))}
                        </div>
                        <button
                          type="button"
                          className={`verify-btn cursor ${
                            !isOtpComplete ? "disabled" : ""
                          }`}
                          disabled={!isOtpComplete}
                          onClick={handleVerifyOtp}
                        >
                          Verify
                        </button>
                      </div>
                    )}
                    {isOtpVerified && (
                      <>
                        <div className="input-box password">
                          <input
                            type="password"
                            name="password"
                            placeholder="Create Password"
                            value={formData.password}
                            onChange={handleChange}
                          />
                        </div>
                        <div className="input-box confirm-password">
                          <input
                            type="password"
                            name="confirmPassword"
                            placeholder="Re-enter your Password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            onFocus={handleConfirmFocus}
                            onBlur={handleConfirmBlur}
                          />
                        </div>
                        {isMatch && (
                          <p
                            style={{
                              color: "red",
                              fontSize: "12px",
                              margin: "0",
                            }}
                          >
                            Passwords do not match
                          </p>
                        )}
                      </>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <div className="input-box">
                    <input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      type="text"
                      placeholder="Enter Your Name"
                    />
                  </div>
                  <div className="input-box">
                    <input
                      name="restoName"
                      value={formData.restoName}
                      onChange={handleChange}
                      type="text"
                      placeholder="Restaurant Name"
                    />
                  </div>
                  <div className="input-box">
                    <select
                      name="type"
                      value={formData.type}
                      onChange={handleChange}
                      id=""
                    >
                      <option value="" disabled>
                        --Select Restaurant Type--
                      </option>
                      <option value="VEG">VEG</option>
                      <option value="NON_VEG">NON VEG</option>
                      <option value="BOTH">BOTH</option>
                    </select>
                  </div>
                  <div className="input-box">
                    <input
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      type="text"
                      placeholder="Restaurant Location (eg., Udupi)"
                    />
                  </div>
                  <div className="input-box">
                    <input
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      type="text"
                      placeholder="Email (Optional)"
                    />
                  </div>
                </>
              )}

              <div className="next-btn-container">
                {isNextClicked ? (
                  <>
                    <div className="butns-container">
                      <button
                        type="button"
                        className="back-btn"
                        onClick={handleBack}
                      >
                        <div className="txt">Back</div>
                      </button>
                      <button
                        onClick={handleCreateAccount}
                        type="button"
                        className={`next-btn cursor ${
                          !isSecondPageFormValid ? "disabled" : ""
                        }`}
                      >
                        <div className="txt">Create Account</div>
                        <div className="right-arrow ="></div>
                      </button>
                    </div>
                  </>
                ) : (
                  <button
                    type="button"
                    className={`next-btn cursor ${
                      !isFirstPageFormValid ? "disabled" : ""
                    }`}
                    onClick={handleNext}
                    disabled={!isFirstPageFormValid}
                  >
                    <div className="txt">Next</div>
                    <div className="right-arrow =">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 1024 1024"
                      >
                        <path
                          fill="#fff"
                          d="M338.752 104.704a64 64 0 0 0 0 90.496l316.8 316.8l-316.8 316.8a64 64 0 0 0 90.496 90.496l362.048-362.048a64 64 0 0 0 0-90.496L429.248 104.704a64 64 0 0 0-90.496 0"
                          stroke-width="25.5"
                          stroke="#f3f3f3"
                        />
                      </svg>
                    </div>
                  </button>
                )}
              </div>
            </div>
            <Link to={"/"}>
              <div className="back-to-login cursor">
                Already have an account? Login in
              </div>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignupForm;
