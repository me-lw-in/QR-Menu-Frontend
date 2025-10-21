
import './App.css'
import LoginForm from './assets/components/pages/LoginForm'
import { ToastContainer, toast } from 'react-toastify';

function App() {
  
  return (
    <>
      <div className="app">
      <LoginForm/>
      <ToastContainer position="bottom-right"/>
    </div>
    </>
  )
}

export default App
