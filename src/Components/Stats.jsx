import React from 'react'
import { useFadeInOnScroll } from '../hooks/useFadeInOnScroll'

export default function Stats() {
  const fadeInRef = useFadeInOnScroll();
  return (
    <>
        <section className="stats-section gen-section fade-in-section fade-in-up" ref={fadeInRef} id="about">
        <div className="container">
            <div className="row text-center g-4">
                <div className="col-md-3">
                    <h3>500+</h3>
                    <p>Properties Sold</p>
                </div>
                <div className="col-md-3">
                    <h3>120+</h3>
                    <p>Active Listings</p>
                </div>
                <div className="col-md-3">
                    <h3>10+</h3>
                    <p>Years Experience</p>
                </div>
                <div className="col-md-3">
                    <h3>98%</h3>
                    <p>Happy Clients</p>
                </div>
            </div>
        </div>
    </section>
    </>
  )
}
