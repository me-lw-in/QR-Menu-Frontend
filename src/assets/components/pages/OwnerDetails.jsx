import React from "react";
import "../styles/OwnerDetails.css";

const OwnerDetails = ({ ownerDetails }) => {
  if (ownerDetails == null) {
    return null;
  }

  return (
    <>
      <div className="user-resto-details-main-container">
        <div className="user-resto-details box-shadow padding border-radius font-color">
          <div className="user-details-title">Your Details</div>
          <div className="user-details-container">
            <div className="user-name-container user-deets-style">
              <div className="user-name-title bold">Name: </div>
              <div className="users-name"> {ownerDetails.name}</div>
            </div>
            <div className="phone-num-container user-deets-style">
              <div className="phone-num-title bold">Contact No:</div>
              <div className="phone-number">{ownerDetails.phoneNumber}</div>
            </div>
            <div className="resto-name-container user-deets-style">
              <div className="resto-name-title bold">Restaurant Name:</div>
              <div className="resto-name">{ownerDetails.restaurantName}</div>
            </div>
            <div className="resto-type-container user-deets-style">
              <div className="resto-type-title bold">Restaurant Type:</div>
              <div className="resto-type">{ownerDetails.type}</div>
            </div>
            <div className="resto-address-container user-deets-style">
              <div className="resto-address-title bold">
                Restaurant Address:
              </div>
              <div className="resto-address">{ownerDetails.restaurantAddress}</div>
            </div>
          </div>
        </div>
        <div className="resto-availability box-shadow padding border-radius font-color">
          <div className="availabilty-title">Availability</div>
          <div className="toggle-button-container">
            <div className="glow-button"></div>
            <div className="availabilty-val">Opened</div>
            <div className="availability-toggle-button">
              <div className="toggle-circle"></div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default OwnerDetails;
