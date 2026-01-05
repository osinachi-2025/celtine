import React from 'react'
import Header from './Header'
import Hero from './Hero'
import Properties from './Properties'
import About from './About'
import Stats from './Stats'
import FeaturedProducts from './FeaturedProducts'
import Testimonials from './Testimonials'
import Footer from './Footer'
import About2 from './About2'
import Services from './Services'

export default function Home() {
  return (
    <>
        <Header />
        <Hero />
        <Properties /> 
        <Services />
        <About2 />
        <About />
        <Stats />
        <FeaturedProducts />
        <Testimonials />
    </>
  )
}
