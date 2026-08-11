import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

createRoot(document.getElementById('root')).render(
  <>
  <StrictMode>
    <BrowserRouter>
    <App />
    </BrowserRouter>
  </StrictMode>

  <Toaster
  position="top-center"
  gutter={12}
  toastOptions={{
    duration: 2200,
    style: {
      background: "#111111",
      color: "#ffffff",
      border: "1px solid #27272a",
      borderRadius: "18px",
      padding: "14px 16px",
      boxShadow: "0 10px 30px rgba(0,0,0,0.45)",
      fontSize: "14px",
      fontWeight: "500",
    },
  }}
/>
  </>
  
)
