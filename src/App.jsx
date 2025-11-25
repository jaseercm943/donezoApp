import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Projects from './pages/Projects'

import Dashboard from './pages/Dashboard'
import "@radix-ui/themes/styles.css";
import { Button } from "@/components/ui/button"

function App() {
  

  return (
    <>
     
      <Routes>
        <Route path='/' element={<Dashboard/>}/>
        <Route path='/projects' element={<Projects/>}/>
      </Routes>
    </>
  )
}

export default App
