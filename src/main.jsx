import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import App from './App.jsx'
import NotFound from './assets/components/pages/NotFound.jsx'
import Dashboard from './assets/components/pages/Dashboard.jsx'
import CustomerMenu from './assets/components/pages/CustomerMenu.jsx'
import QrCode from './assets/components/pages/QrCode.jsx'
import LoginForm from './assets/components/pages/LoginForm.jsx'
import SignupForm from './assets/components/pages/SignupForm.jsx'

const router = createBrowserRouter([
  {path:"/", element:<App/>},
  {path:"/login", element:<LoginForm/>},
  {path:"/home", element:<Dashboard/>},
  {path:"/menu", element:<CustomerMenu/>},
  {path:"/generate-qrcode", element:<QrCode/>},
  {path:"/signup", element:<SignupForm/>},
  {path:"*",element:<NotFound/>},
    
  ])


createRoot(document.getElementById('root')).render(
  <StrictMode>
  <RouterProvider router={router}/>
  </StrictMode>,
)
