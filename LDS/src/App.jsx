import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Homepage from "./sections/homepage/homepage"
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AboutUsPage from './sections/homepage/aboutUsPage'
import ScrollToTop from './components/utility/scrollToTop'
function App() {
  

  return (
    // <>
    // <Homepage/>
    // </>

    <BrowserRouter>
    <ScrollToTop/>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/aboutUs" element={<AboutUsPage/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
