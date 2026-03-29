import { useState } from 'react'
import reactLogo from '../assets/react.svg'
import viteLogo from '../assets/vite.svg'
import heroImg from '../assets/hero.png'
import './styles'
import {BrowserRouter, Route, Routes} from "react-router-dom";
import AppRouters from "./router/AppRouters.jsx";
import Home from "../pages/home/Home.jsx";
import Dictionary from "../pages/dictionary/Dictionary.jsx";

function App() {
  return (
      <BrowserRouter>
          <AppRouters/>
      </BrowserRouter>
  )
}

export default App

// /app
// /pages
// /widgets
// /features
// /entities
// /shared
