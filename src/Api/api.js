const API_BASE_URL = 'http://localhost:8080'; 

export const ENDPOINTS = {
    login: `${API_BASE_URL}/api/auth/login`,
    createMenu: `${API_BASE_URL}/api/menu/generate-menu`,
    getUserProfile: `${API_BASE_URL}/api/account/`,
    getMenu: `${API_BASE_URL}/api/menu/my-menu/`,
    saveMenu: `${API_BASE_URL}/api/menu/create-menu`,
    generateQrCode: `${API_BASE_URL}/api/qrcode/generate/`,
    createAccount: `${API_BASE_URL}/api/account/register`,
    requestOtp: `${API_BASE_URL}/api/account/phone-otp/request`,
    verifyOtp: `${API_BASE_URL}/api/account/phone-otp/verify`
};