import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import RecipeFiApplterApp from './RecipeFiApplterApp.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RecipeFiApplterApp />
  </StrictMode>,
)
