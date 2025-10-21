import React, { useState } from "react";
import "../styles/Header.css";
import plateLogo from "../../logo/plate.svg";
import profileIcon from "../../logo/profile.svg";
import createEditICON from "../../logo/create-menu.svg";
import qrIcon from "../../logo/qr-icon.svg";
import ProfilePopUpContainer from "./ProfilePopUpContainer";
import { Link } from "react-router-dom";


const Header = () => {
  const [isProfileClicked, setisProfileClicked] = useState(false);
  const handleProfileClick = () => {
    setisProfileClicked(!isProfileClicked);
  };

  const handleCloseProfilePopup = () => {
    setisProfileClicked(false);
  };

  return (
    <>
      <div className="header-container">
        <Link to={"/home"}>
          <div className="logo-main-container cursor">
            <div className="title">What To Eat</div>
            <div className="log-img">
              <img src={plateLogo} alt="logo" />
            </div>
          </div>
        </Link>

        <div className="options-container">
          {/* <div className="edit-menu-or-create-menu-container cursor header-button">
            <div className="create-or-edit-menu-title">Create menu</div>
            <div className="create-edit-menu-icon">
              <img src={createEditICON} alt="edit" />
            </div>
          </div> */}
          <Link to={"/generate-qrcode"}>
            <div className="generate-qr-container cursor header-button">
              <div className="generate-qr-title">Generate QR</div>
              <div className="generate-qr-logo">
                <img src={qrIcon} alt="qrIcon" />
              </div>
            </div>
          </Link>
          <div
            className="profile-container cursor"
            onClick={handleProfileClick}
          >
            <div className="profile-title">Profile</div>
            {isProfileClicked && (
              <ProfilePopUpContainer onClose={handleCloseProfilePopup} />
            )}

            <div className="profile-icon">
              <img src={profileIcon} alt="profile" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
