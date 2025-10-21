import React, { useState } from "react";
import "../styles/MenuDisplay.css";
import leftArrow from "../../logo/left.svg";
import rightArrow from "../../logo/right.svg";
import { useEffect } from "react";
import axios from "axios";
import { ENDPOINTS } from "../../../Api/api";
import { toast } from "react-toastify";

const MenuDisplay = ({
  menuData,
  selectedCategory,
  setCategory,
  isEditingCategory,
  setisEditingCategory,
  onUpdateCategoryName,
  isEditingDishes,
  saveButtonVisibilty,
  fetchMenuAfterCreatingData,
}) => {
  const [startIndex, setstartIndex] = useState(0);
  const [editedName, seteditedName] = useState("");
  const maxVisibility = 4;
  const categoryToDisplay = menuData.categories.slice(
    startIndex,
    startIndex + maxVisibility
  );

  const handleRightArrowClick = () => {
    setstartIndex(
      Math.min(
        startIndex + maxVisibility,
        menuData.categories.length - maxVisibility
      )
    );
  };

  const handleLeftArrowClick = () => {
    setstartIndex(Math.max(startIndex - maxVisibility, 0));
  };

  // const handleEditCategory = (category) => {
  //   seteditingCategory(category);
  //   seteditedName(category.categoryName);
  // };

  const handleSaveEdit = (oldName) => {
    if (editedName.trim() === "") {
      // setEditingCategory(null);
      seteditedName(oldName);
      return;
    }
    onUpdateCategoryName(oldName, editedName.trim());
    // setEditingCategory(null);
    setisEditingCategory(false);
  };

  const handleKeyDown = (e, oldName) => {
    if (e.key === "Enter") {
      handleSaveEdit(oldName);
    }
  };

  const handleItemChangeAndSave = (item, field, value) => {
    let finalValue = value;
    if (field === "price") {
      finalValue = parseFloat(value) || 0;
    }
    onUpdateDish(selectedCategory.categoryName, item.id, {
      [field]: finalValue,
    });
  };

  const handleSaveMenu = async() => {
    // 1. Get the restaurant ID from local storage
    const restaurantId = localStorage.getItem("restaurantId");

    if (!menuData || !menuData.categories) {
      toast.error("No menu data to save.");
      return;
    }
    if (!restaurantId) {
      toast.error("Owner ID not found. Please log in again.");
      return;
    }

     // 2. Prepare the data to match the backend DTO structure
    const preparedCategories = menuData.categories.map((category, catIndex) => {
      const preparedItems = category.items.map((item, itemIndex) => {
        return {
          name: item.itemName, 
          isVeg: item.isVeg,
          price: parseFloat(item.price), // Converting price to a number
          isNew: true,
          displayOrder: itemIndex + 1,
        };
      });

      return {
        categoryName: category.categoryName,
        displayOrder: catIndex + 1,
        isNew: true,
        items: preparedItems,
      };
    });

     const menuSetupRequestDto = {
      ownerId: parseInt(restaurantId, 10),
      categories: preparedCategories,
    };

    
    toast.success("Saving menu to backend...");

    try {
      const token = localStorage.getItem("jwtToken");
      const response = await axios.post(
        ENDPOINTS.saveMenu, 
        menuSetupRequestDto,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );
     
      toast.success("Menu saved successfully!");
      fetchMenuAfterCreatingData()

    } catch (error) {
      console.error("Error saving menu:", error);
      toast.error("Failed to save menu.");
    }
  };

  useEffect(() => {
    if (isEditingCategory && selectedCategory) {
      seteditedName(selectedCategory.categoryName);
    }
  }, [isEditingCategory, selectedCategory]);

  return (
    <>
      <div className="menu-dispay-container">
        <div className="categories-header">
          <button
            className="left-arrow cursor"
            disabled={startIndex === 0}
            onClick={handleLeftArrowClick}
          >
            <img src={leftArrow} alt="left" />
          </button>
          <div className="category-container">
            {categoryToDisplay.map((category) => {
              const isSelectedAndEditing =
                isEditingCategory &&
                selectedCategory?.categoryName === category.categoryName;
              return (
                <div
                  key={category.id}
                  className={`category cursor  ${
                    selectedCategory?.categoryName === category.categoryName
                      ? "active-category"
                      : ""
                  }`}
                  onClick={() => setCategory(category)}
                >
                  {isSelectedAndEditing ? (
                    <input
                      className="menu-input-edit"
                      type="text"
                      value={editedName}
                      onChange={(e) => seteditedName(e.target.value)}
                      onKeyDown={(e) => handleKeyDown(e, category.categoryName)}
                      onBlur={() => handleSaveEdit(category.categoryName)}
                      autoFocus
                    />
                  ) : (
                    <span>{category.categoryName}</span>
                  )}
                </div>
              );
            })}
          </div>
          <button
            className="right-arrow cursor"
            onClick={handleRightArrowClick}
            disabled={startIndex >= menuData.categories.length - maxVisibility}
          >
            <img src={rightArrow} alt="right" />
          </button>
        </div>

        {selectedCategory && (
          <div className="items-container">
            {selectedCategory.items.map((items) => {
              return (
                <div className="dish-container">
                  <div
                    className="veg-nonveg"
                    style={{ backgroundColor: items.isVeg ? "#008000" : "red" }}
                  ></div>
                  <div className="dish-name">
                    {isEditingDishes ? (
                      <input
                        type="text"
                        value={items.itemName}
                        onChange={(e) =>
                          handleItemChangeAndSave(
                            items,
                            "itemName",
                            e.target.value
                          )
                        }
                        onBlur={(e) =>
                          handleItemChangeAndSave(
                            items,
                            "itemName",
                            e.target.value
                          )
                        }
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.target.blur(); // Trigger blur to save
                          }
                        }}
                        className="dish-edit-input"
                      />
                    ) : (
                      <span>{items.itemName}</span>
                    )}
                  </div>
                  <div className="dish-price">
                    {isEditingDishes ? (
                      <input
                        type="number" // Use type="number" for prices
                        value={items.price}
                        onChange={(e) =>
                          handleItemChangeAndSave(
                            items,
                            "price",
                            e.target.value
                          )
                        }
                        onBlur={(e) =>
                          handleItemChangeAndSave(
                            items,
                            "price",
                            e.target.value
                          )
                        }
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.target.blur(); // Trigger blur to save
                          }
                        }}
                        className="dish-edit-input price-input"
                      />
                    ) : (
                      <span>₹ {items.price}</span>
                    )}
                  </div>
                  <div className="toggle-button">
                    <div className="toggle-button-circle"></div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
        {saveButtonVisibilty && (
          <div className="save-button-container">
            <button
              type="submit"
              className="save-button cursor"
              onClick={handleSaveMenu}
            >
              Save
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default MenuDisplay;
