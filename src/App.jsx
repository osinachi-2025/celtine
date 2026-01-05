import React, { useEffect } from 'react'
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useFadeInOnScroll } from './hooks/useFadeInOnScroll'
import Header from './Components/Header'
import Home from './Components/Home'
import { Route, Routes } from 'react-router-dom'
import Properties from './Components/Properties'
import FeaturedProducts from './Components/FeaturedProducts'
import Hero from './Components/Hero'
import Services from './Components/Services'
import Form from './Components/Form'
import About from './Components/About'
import About2 from './Components/About2'
import Testimonials from './Components/Testimonials'
import Stats from './Components/Stats'
import Footer from './Components/Footer'
import ContactForm from './Components/Contact'
import Residential from './Components/Residential'
import Commercial from './Components/Commercial'
import Land from './Components/Land'
import Luxury from './Components/Luxury'
import Login from './Components/Auth/Login'
import Register from './Components/Auth/Register'
import Dashboard from './Components/Dashboard'
import ProtectedRoute from './Components/ProtectedRoute'
import ResidentDetail from './Components/ResidentDetail'
import CommercialDetails from './Components/CommercialDetails'
import LandDetails from './Components/LandDetails'
import LuxuryDetails from './Components/LuxuryDetails'


function App() {
  const [users, setUsers] = useState([])

  useEffect(() => {
    fetch('http://localhost:3000/users')
      .then(res => res.json())
      .then(data => setUsers(data))
  }, [])

  return (
    <>
      <Header />
      {/* <Home /> */}
      <Routes>
        <Route path='/' element = {<Home />}></Route>
        <Route path='/properties' element = {
          <>
            <Properties />
            <FeaturedProducts />
          </>
        }></Route>
        <Route path='/services' element = {<><Hero /><Services /></>}></Route>
        <Route path='/about' element = {<><About2 /><About /> <FeaturedProducts /></>}></Route>
        <Route path='/testimonials' element = {<><Testimonials /> <About /> <Stats /> <FeaturedProducts /></>}></Route>
        <Route path='/contact' element = {<><ContactForm /></>}></Route>
        <Route path='/form' element = {<Form users={users} setUsers={setUsers} />}></Route>
        <Route path='/residential' element = {<><Residential /></>}></Route>
        <Route path='/commercial' element = {<><Commercial /></>}></Route>
        <Route path='/land' element = {<><Land /></>}></Route>
        <Route path='/luxury' element = {<><Luxury /></>}></Route>
        <Route path='/property-details/:id' element = {<><ResidentDetail /></>}></Route>
        <Route path='/commercial-details/:id' element = {<><CommercialDetails /></>}></Route>
        <Route path='/land-details/:id' element = {<><LandDetails /></>}></Route>
        <Route path='/luxury-details/:id' element = {<><LuxuryDetails /></>}></Route>
        <Route path='/login' element={<Login />}></Route>
        <Route path='/register' element={<Register />}></Route>
        <Route path='/dashboard' element={<ProtectedRoute><Dashboard /></ProtectedRoute>}></Route>
      </Routes>
      <Footer />
    </>
  )
}

export default App
