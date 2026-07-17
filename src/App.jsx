import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import Navbar from './components/Navbar'
import Home from './components/Home'
import { BrowserRouter, Route,Routes } from 'react-router-dom'
import MovieDetails from './components/MovieDetails'

function App() {
  const [count, setCount] = useState(0)

  return (
   <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/movie/:movieID' element={<MovieDetails/>}/>
      </Routes>
   
   </BrowserRouter>
  )
}

export default App
