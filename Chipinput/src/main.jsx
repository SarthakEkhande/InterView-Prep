import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import ChipsInput from './App.jsx'
import CalculateAge from './CalculateAge.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <ChipsInput /> */}
    <CalculateAge/>
  </StrictMode>,
)
