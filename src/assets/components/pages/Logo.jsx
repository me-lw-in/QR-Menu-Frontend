import React from 'react'
import logo from "../../logo/plate.svg";
import "../styles/Logo.css";


const Logo = () => {
  return (
    <>
      <div className="logo-container">
          <div className="logo">
            <h1>What To Eat</h1>
            <img src={logo} alt="logo" />
          </div>
        </div>
    </>
  )
}

export default Logo
