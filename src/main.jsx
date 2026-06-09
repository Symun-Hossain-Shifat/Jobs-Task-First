import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Navbarpage from './Components/Navbar'
import Footerpage from './Components/Footer'


createRoot(document.getElementById('root')).render(
  <StrictMode>
 <Navbarpage></Navbarpage>
 <Footerpage></Footerpage>
  </StrictMode>,
)
