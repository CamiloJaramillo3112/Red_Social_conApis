import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './styles/index.css'
console.log('VITE_AUTH_MODE =', import.meta.env.VITE_AUTH_MODE);
console.log('VITE_API_URL =', import.meta.env.VITE_API_URL);


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)