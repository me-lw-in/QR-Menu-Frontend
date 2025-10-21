import React, { useEffect } from "react";
import Header from "./Header";
import "../styles/QrCode.css";
import { useState } from "react";
import axios from "axios";
import { ENDPOINTS } from "../../../Api/api";
import { data } from "react-router-dom";
import { toast } from "react-toastify";

const QrCode = () => {
  const [qrCodeImage, setQrCodeImage] = useState(null);

  useEffect(() => {
    const fetchQrCode = async () => {
      try {
        const restoId = localStorage.getItem("restaurantId");
        const token = localStorage.getItem("jwtToken");
        if (restoId) {
          const response = await axios.get(ENDPOINTS.generateQrCode + restoId, {
            responseType: "arraybuffer",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });

          const base64Image = btoa(
            new Uint8Array(response.data).reduce(
              (data, byte) => data + String.fromCharCode(byte),
              ""
            )
          );
          setQrCodeImage(`data:image/png;base64,${base64Image}`);
        }
      } catch {
        toast.error("Failed to fetch QR code");
      }
    };

    fetchQrCode();
  }, []);

  return (
    <>
      <Header />
      <div className="qr-code-main-container">
        <div className="qr-code-container box-shadow">
          <div className="qr-code-img">
            {qrCodeImage && <img src={qrCodeImage} alt="QrCode" />}
          </div>
          <div className="download-button-container">
            <div className="download-button cursor">
              Download
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="30px"
                height="30px"
                viewBox="0 0 24 24"
              >
                <g
                  fill="none"
                  stroke="#fff"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                >
                  <path
                    fill="#fff"
                    fill-opacity="0"
                    stroke-dasharray="20"
                    stroke-dashoffset="20"
                    d="M12 4h2v6h2.5l-4.5 4.5M12 4h-2v6h-2.5l4.5 4.5"
                  >
                    <animate
                      fill="freeze"
                      attributeName="fill-opacity"
                      begin="0.7s"
                      dur="0.5s"
                      values="0;1"
                    />
                    <animate
                      fill="freeze"
                      attributeName="stroke-dashoffset"
                      dur="0.4s"
                      values="20;0"
                    />
                  </path>
                  <path
                    stroke-dasharray="14"
                    stroke-dashoffset="14"
                    d="M6 19h12"
                  >
                    <animate
                      fill="freeze"
                      attributeName="stroke-dashoffset"
                      begin="0.5s"
                      dur="0.2s"
                      values="14;0"
                    />
                  </path>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default QrCode;
