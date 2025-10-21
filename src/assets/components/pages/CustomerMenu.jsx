import React, { useState, useEffect } from "react";
import leftArrow from "../../logo/left.svg";
import rightArrow from "../../logo/right.svg";
import "../styles/CustomerMenu.css";
import axios from "axios";
import plateLogo from "../../logo/plate.svg";
import { useSearchParams } from "react-router-dom";

const CustomerMenu = () => {
  const [startIndex, setstartIndex] = useState(0);
  const [selectedCategory, setselectedCategory] = useState(null);
  const [menuData, setmenuData] = useState(null);

  const [maxVisibility, setMaxVisibility] = useState(4);

  const handleLeftArrowClick = () => {
    setstartIndex(Math.max(startIndex - maxVisibility, 0));
  };

  const handleRightArrowClick = () => {
    setstartIndex(
      Math.min(
        startIndex + maxVisibility,
        menuData?.categories?.length - maxVisibility || 0
      )
    );
  };

  const [searchParams] = useSearchParams();
  const restoId = searchParams.get("restoId");

  useEffect(() => {
    if (restoId) {
      const fetchMenu = async () => {
        try {
          const myMenu = await axios.get(
            `http://192.168.0.105:8080/api/menu/my-menu/${restoId}`,
            {
              headers: {
                Accept: "application/json",
              },
            }
          );

          setmenuData(myMenu.data);

          if (myMenu.data.categories && myMenu.data.categories.length > 0) {
            setselectedCategory(myMenu.data.categories[0]);
          }
        } catch (error) {
          toast.error("Failed to fetch menu data:", error);
        }
      };
      fetchMenu();
    }
  }, []);

  // Effect to update maxVisibility on screen resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 468) {
        setMaxVisibility(3);
      } else {
        setMaxVisibility(4);
      }
    };

    // Set initial value
    handleResize();

    // Add event listener for window resize
    window.addEventListener("resize", handleResize);

    // Clean up the event listener when the component unmounts
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const categoryToDisplay = menuData?.categories?.slice(
    startIndex,
    startIndex + maxVisibility
  );

  // Display a loading message until menuData is available
  if (!menuData) {
    return <div>Loading menu...</div>;
  }

  return (
    <>
      <div className="header-container-customer">
        <div className="logo-main-container cursor">
          <div className="title">What To Eat</div>
          <div className="log-img">
            <img src={plateLogo} alt="logo" />
          </div>
        </div>
      </div>
      <div className="menu-display-main-container-customer">
        <div className="menu-display-container">
          <div className="categories-header-customer">
            <button
              className="left-arrow cursor"
              disabled={startIndex === 0}
              onClick={handleLeftArrowClick}
            >
              <img src={leftArrow} alt="left" />
            </button>
            <div className="category-container-customer">
              {categoryToDisplay.map((category) => {
                return (
                  <div
                    key={category.id}
                    className={`category cursor  ${
                      selectedCategory?.categoryName === category.categoryName
                        ? "active-category"
                        : ""
                    }`}
                    onClick={() => setselectedCategory(category)}
                  >
                    <span>{category.categoryName}</span>
                  </div>
                );
              })}
            </div>
            <button
              className="right-arrow cursor"
              onClick={handleRightArrowClick}
              disabled={
                startIndex >= menuData?.categories.length - maxVisibility
              }
            >
              <img src={rightArrow} alt="right" />
            </button>
          </div>

          {selectedCategory && (
            <div className="items-container-customer">
              {selectedCategory.items.map((items) => {
                return (
                  <div className="dish-container">
                    <div
                      className="veg-nonveg"
                      style={{
                        backgroundColor: items.isVeg ? "#008000" : "red",
                      }}
                    ></div>
                    <div className="dish-name-customer">
                      <span>{items.itemName}</span>
                    </div>
                    <div className="dish-price-customer">
                      <span>₹ {items.price}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CustomerMenu;
