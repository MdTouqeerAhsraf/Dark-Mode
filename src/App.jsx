import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Componets/Navbar'
import Home from './Componets/Home'

const App = () => {

  return (
    <div className='h-screen'>
      <Navbar/>
      <Home/>

    </div>
  )
}

export default App
