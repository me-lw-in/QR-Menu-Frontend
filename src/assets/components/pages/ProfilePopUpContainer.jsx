import React from "react";
import "../styles/ProfilePopUpContainer.css";
import { Links, useNavigate } from "react-router-dom";
import editProfile from "../../logo/edit-profile.svg";

const ProfilePopUpContainer = ({ onClose }) => {
  const handleEdit = () => {
    onClose();
  };

  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.clear()
    navigate("/")
  };
  return (
    <>
      <div className="profile-dropdown-container">
        <div
          className="edit-profile dropdown-buttons cursor header-button"
          onClick={handleEdit}
        >
          Edit profile
          <img src={editProfile} alt="" />
        </div>
        <div
          className="logout-tab dropdown-buttons cursor header-button"
          onClick={handleLogout}
        >
          Logout
          <img src="" alt="" />
        </div>
      </div>
    </>
  );
};

export default ProfilePopUpContainer;
