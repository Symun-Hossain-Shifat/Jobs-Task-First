import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Navbarpage from './Components/Navbar'
import Footerpage from './Components/Footer'
import Bannerpage from './Components/Banner'
import Reviewpage from './Components/Review'
import Routinepage from './Components/Routine'
import ProjectListSection from './Components/Projecttable'


createRoot(document.getElementById('root')).render(
  <StrictMode>
 <Navbarpage></Navbarpage>
 <Bannerpage></Bannerpage>
 <Routinepage></Routinepage>
 <ProjectListSection></ProjectListSection>
 <Reviewpage></Reviewpage>
 <Footerpage></Footerpage>
  </StrictMode>,
)
