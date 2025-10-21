import React, { useState, useRef } from "react";
import "../styles/ImageUpload.css";
import generate from "../../logo/generate.svg";
import { useForm } from "react-hook-form";
import axios from "axios";
import { ENDPOINTS } from "../../../Api/api";
import MenuDisplay from "./MenuDisplay";

const ImageUpload = ({ onPreviewData, changeSaveVisibilty }) => {
  const [images, setImages] = useState([]);
  const fileInputRef = useRef(null);
  const dragItem = useRef(null);
  const dragOverItem = useRef(null);
  const { register, handleSubmit } = useForm();
  const [isUploading, setisUploading] = useState(false);
  const [previewData, setPreviewData] = useState(null);

  const CREATE_MENU_URL = ENDPOINTS.createMenu;

  const handleFileChange = (e) => {
    const files = e.target.files;

    if (files.length > 0) {
      const newImages = Array.from(files).map((file) => ({
        file,
        url: URL.createObjectURL(file),
      }));

      setImages((prevImages) => [...prevImages, ...newImages]);
    }
  };

  const handleDeleteImage = (index) => {
    URL.revokeObjectURL(images[index].url);
    const updatedImages = images.filter((_, i) => i !== index);
    setImages(updatedImages);
  };

  const handleContainerClick = () => {
    fileInputRef.current.click();
  };

  const handleDragStart = (e, index) => {
    dragItem.current = index;
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragEnter = (e, index) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    dragOverItem.current = index;
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDragEnd = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const newImages = [...images];

    const [draggedItem] = newImages.splice(dragItem.current, 1);

    newImages.splice(dragOverItem.current, 0, draggedItem);

    dragItem.current = null;
    dragOverItem.current = null;
    setImages(newImages);
  };

  // Deconstruct the ref and other props from the register function
  const { ref: rhfRef, ...rest } = register("files", {
    onChange: handleFileChange, // Pass your function here
  });

  // This is the function that handles the form submission
  const onSubmit = async (data) => {
    const files = data.files;

    // Check if there are files to upload
    if (files.length === 0) {
      // setStatusMessage("Please select one or more files to upload.");
      return;
    }

    setisUploading(true);
    // setStatusMessage("Uploading files, please wait...");

    // Create a FormData object to send the files
    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append("files", files[i]);
    }


    try {
      const token = localStorage.getItem("jwtToken");
      const response = await axios.post(CREATE_MENU_URL, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      // setStatusMessage("Upload successful! Response: " + response.data);
      
      onPreviewData(response.data);
      changeSaveVisibilty();
    } catch (error) {
      console.error("Upload error:", error);
      // setStatusMessage(
      //   "Upload failed: " + (error.response?.data || error.message)
      // );
    } finally {
      setisUploading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="image-upload-wrapper">
        <h2 className="upload-title">Upload Images or PDF</h2>

        <div onClick={handleContainerClick} className="upload-area">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="upload-icon"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-4 3 3 5-5V15z"
              clipRule="evenodd"
            />
          </svg>
          <p className="upload-text">
            Drag and drop images here, or click to upload
          </p>

          <input
            type="file"
            {...rest}
            ref={(e) => {
              rhfRef(e); // Give the ref to React Hook Form
              fileInputRef.current = e; // Give the ref to your custom ref
            }}
            multiple
            accept="image/*"
            className="hidden-input"
          />
        </div>

        {images.length > 0 && (
          <div className="uploaded-images-section">
            <h3 className="uploaded-images-title">Uploaded File</h3>
            <div className="image-grid">
              {images.map((image, index) => (
                <div
                  key={index}
                  className="image-preview-container"
                  draggable
                  onDragStart={(e) => handleDragStart(e, index)}
                  onDragEnter={(e) => handleDragEnter(e, index)}
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  onDragEnd={handleDragEnd}
                >
                  <img
                    src={image.url}
                    alt={`Uploaded preview ${index}`}
                    className="image-preview"
                  />

                  <button
                    onClick={() => handleDeleteImage(index)}
                    className="delete-button"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="delete-icon"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
        <button
          type="submit"
          className="generate-button cursor"
          disabled={isUploading || images.length === 0}
        >
          {isUploading ? "Generating..." : "Create"}
          <div className="generate-icon">
            <img src={generate} alt="generate" />
          </div>
        </button>
      </form>
    </>
  );
};

export default ImageUpload;
