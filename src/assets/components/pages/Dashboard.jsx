import React, { useState, useEffect } from "react";
import "../styles/Dashboard.css";
import Header from "./Header";
import OwnerDetails from "./OwnerDetails";
import ImageUpload from "./ImageUpload";
import MenuDisplay from "./MenuDisplay";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { ENDPOINTS } from "../../../Api/api";

const Dashboard = () => {
  const [menuData, setmenuData] = useState(null);
  const [ownerDetails, setownerDetails] = useState(null);
  const [showAddOptions, setshowAddOptions] = useState(false);
  const [modalView, setModalView] = useState("options");
  const [newCategoryName, setNewCategoryName] = useState("");
  const [selectedCategory, setselectedCategory] = useState(null);
  const [isEditingCategory, setisEditingCategory] = useState(false);
  const [isEditingDishes, setisEditingDishes] = useState(false);
  const [isSaveButtonVisibile, setisSaveButtonVisibile] = useState(false);

  const handleSelectedCategory = (category) => {
    setselectedCategory(category);
  };

  const handlePreviewData = (data) => {
    setmenuData(data);
  };

  const handleAddClick = () => {
    setshowAddOptions(true);
    setModalView("options");
  };

  const handleEditClick = () => {
    setshowAddOptions(true);
    setModalView("editMenu");
  };

  const handleAddCategory = () => {
    setModalView("addCategory");
    setNewCategoryName("");
  };
  const handleAddDish = () => {
    setModalView("addDish");
    setNewCategoryName("");
  };

  const handleCancel = () => {
    setshowAddOptions(false);
    setNewCategoryName("");
    setisEditingCategory(false);
    setisEditingDishes(false);
  };

  const handleEditCategoryClick = () => {
    setisEditingCategory(true);
    setshowAddOptions(false);
  };

  const handleEditDishesClick = () => {
    setisEditingDishes(true);
    setshowAddOptions(false);
  };

  const handleChangeSaveButtonVsibility = () => {
    setisSaveButtonVisibile(true);
  };

  const fetchMenuData = async () => {
    const userName = localStorage.getItem("userName");
    const token = localStorage.getItem("jwtToken");

    try {
      const userResponse = await axios.get(
        ENDPOINTS.getUserProfile + userName,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      localStorage.setItem("restaurantId", userResponse.data.restaurantId);
      setownerDetails(userResponse.data);

      const myMenu = await axios.get(
        ENDPOINTS.getMenu + userResponse.data.restaurantId,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );
      setmenuData(myMenu.data);
     
    } catch (error) {
      setmenuData(null);
    }
  };

  const handleSaveCategory = () => {
    const trimmedCategoryName = newCategoryName.trim();

    if (trimmedCategoryName === "") {
      handleCancel();
      return;
    }
    const formattedCategoryName =
      trimmedCategoryName.charAt(0).toUpperCase() +
      trimmedCategoryName.slice(1).toLowerCase();

    if (menuData && menuData.categories) {
      const categoryExists = menuData.categories.some(
        (category) =>
          category.categoryName.toLowerCase() ===
          formattedCategoryName.toLowerCase()
      );

      if (categoryExists) {
        console.error("A category with this name already exists.");
        handleCancel();
        return;
      }
    }

    const newCategory = {
      categoryName: formattedCategoryName,
      items: [],
    };

    if (menuData && menuData.categories) {
      const updatedCategories = [...menuData.categories, newCategory];
      setmenuData({ ...menuData, categories: updatedCategories });
      handleCancel();
      toast.success("New Category Added!");
      
    }
  };

  const handleUpdateCategoryName = (oldName, newName) => {
    const formattedNewName =
      newName.trim().charAt(0).toUpperCase() +
      newName.trim().slice(1).toLowerCase();

    const categoryExists = menuData.categories.some(
      (category) =>
        category.categoryName.toLowerCase() ===
          formattedNewName.toLowerCase() && category.categoryName !== oldName // Exclude the current category from the check
    );

    if (categoryExists) {
      // Handle the case where the new name is a duplicate
      toast.error("A category with this name already exists.");
      return;
    }

    const updatedCategory = menuData.categories.map((category) =>
      category.categoryName === oldName
        ? { ...category, categoryName: formattedNewName }
        : category
    );
    setmenuData({ ...menuData, categories: updatedCategory });
  };

  const fetchMenuAfterCreatingData = async () => {
    const restaurantId = localStorage.getItem("restaurantId");
    const token = localStorage.getItem("jwtToken");
    const myMenu = await axios.get(ENDPOINTS.getMenu + restaurantId, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    });
    setmenuData(myMenu.data);
    setisSaveButtonVisibile(false);
   
  };

  useEffect(() => {
    fetchMenuData();
  }, []);

  useEffect(() => {
    if (menuData && menuData.categories.length > 0) {
      setselectedCategory(menuData.categories[0]);
    }
  }, [menuData]);

  return (
    <>
      <ToastContainer position="bottom-right" />
      <div className="dashboard-container">
        <Header />
        <div className="menu-container">
          <OwnerDetails ownerDetails={ownerDetails} />
          <div className="user-menu box-shadow padding border-radius">
            <div className="menu-heading-container">
              <div className="menu-heading bold">
                {menuData ? "Your Menu" : "Create Menu"}
              </div>
              {menuData && (
                <div className="add-edit-button-container">
                  <div
                    className="add-button button-design cursor"
                    onClick={handleAddClick}
                  >
                    Add
                  </div>
                  <div
                    className="edit-button button-design cursor"
                    onClick={handleEditClick}
                  >
                    Edit
                  </div>
                </div>
              )}
            </div>
            <div className="image-upload-container">
              {menuData ? (
                <MenuDisplay
                  menuData={menuData}
                  selectedCategory={selectedCategory}
                  setCategory={handleSelectedCategory}
                  isEditingCategory={isEditingCategory}
                  setisEditingCategory={setisEditingCategory}
                  onUpdateCategoryName={handleUpdateCategoryName}
                  isEditingDishes={isEditingDishes}
                  saveButtonVisibilty={isSaveButtonVisibile}
                  fetchMenuAfterCreatingData={fetchMenuAfterCreatingData}
                />
              ) : (
                <ImageUpload
                  onPreviewData={handlePreviewData}
                  changeSaveVisibilty={handleChangeSaveButtonVsibility}
                />
              )}
            </div>
            {showAddOptions && (
              <div
                className="modal-backdrop"
                onClick={() => setshowAddOptions(false)}
              >
                <div
                  className="modal-content"
                  onClick={(e) => e.stopPropagation()}
                >
                  {modalView === "options" && (
                    <>
                      <h3 className="modal-title">What do you want to add?</h3>
                      <div className="modal-buttons">
                        <button
                          className="modal-button"
                          onClick={handleAddCategory}
                        >
                          Add Category
                        </button>
                        <button
                          className="modal-button"
                          onClick={handleAddDish}
                        >
                          Add Dish
                        </button>
                      </div>
                    </>
                  )}

                  {modalView === "addCategory" && (
                    <>
                      <h3 className="modal-title">Enter Category Name</h3>
                      <input
                        type="text"
                        placeholder="e.g., Starters, Main Course"
                        value={newCategoryName}
                        onChange={(e) => setNewCategoryName(e.target.value)}
                        className="modal-input"
                        required
                      />
                      <div className="modal-buttons">
                        <button
                          className="modal-button"
                          onClick={handleSaveCategory}
                        >
                          Save
                        </button>
                        <button className="modal-button" onClick={handleCancel}>
                          Cancel
                        </button>
                      </div>
                    </>
                  )}

                  {modalView === "addDish" && (
                    <>
                      <h3 className="modal-title">Enter Dish Name</h3>
                      <input
                        type="text"
                        placeholder="e.g., Pasta, Noodles"
                        value={newCategoryName}
                        onChange={(e) => setNewCategoryName(e.target.value)}
                        className="modal-input"
                        required
                      />
                      <div className="modal-buttons">
                        <button
                          className="modal-button"
                          onClick={handleSaveCategory}
                        >
                          Save
                        </button>
                        <button className="modal-button" onClick={handleCancel}>
                          Cancel
                        </button>
                      </div>
                    </>
                  )}

                  {modalView === "editMenu" && (
                    <>
                      <h3 className="modal-title">What you want to edit?</h3>
                      <div className="modal-buttons">
                        <button
                          className="modal-button"
                          onClick={handleEditCategoryClick}
                        >
                          Edit Category
                        </button>
                        <button
                          className="modal-button"
                          onClick={handleEditDishesClick}
                        >
                          Edit Dishes
                        </button>
                      </div>
                    </>
                  )}

                  <button
                    onClick={() => {
                      setshowAddOptions(false);
                    }}
                    className="modal-close-button"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="close-icon"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
