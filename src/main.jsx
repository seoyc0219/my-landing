import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import content from './content.js'
import './index.css'
import App from './App.jsx'

document.title = content.pageTitle

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
