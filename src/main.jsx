import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Navbarpage from './Components/Navbar'
import Footerpage from './Components/Footer'
import Bannerpage from './Components/Banner'


createRoot(document.getElementById('root')).render(
  <StrictMode>
 <Navbarpage></Navbarpage>
 <Bannerpage></Bannerpage>
 <Footerpage></Footerpage>
  </StrictMode>,
)
