import React from 'react'
import { useTheme } from '../Context/ThemeContext'

const Home = () => {
    const {darkMode} = useTheme();

  return (
    <div className={`p-6 ${darkMode? "bg-gray-900 text-white h-full" : "bg-white  text-black h-full"}`}>
        <h2 className='text-2xl '>Welcome to the homepage</h2>
        <p>This section also change theme</p>
    </div>
  )
}

export default Home