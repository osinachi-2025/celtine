import React from 'react'
import { Link } from 'react-router-dom'
import { useFadeInOnScroll } from '../hooks/useFadeInOnScroll';

export default function Properties() {
  const fadeInRef = useFadeInOnScroll();

  return (
    <section>
        <section className="category-section gen-section fade-in-section fade-in-up" ref={fadeInRef}  id="properties">
        <div className="container">
            <div className="row mb-4 text-center">
                <h2 className="fw-bold">Property Categories</h2>
                <p className="text-muted">Choose from a wide range of property types</p>
            </div>
            <div className="row g-4">

                <div className="col-lg-3 col-md-6">
                    <div className="category-card">
                        <div className="category-image">
                            <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600" alt="Residential" />
                        </div>
                        <div className="category-content">
                            <h5>Residential</h5>
                            <p>Homes, apartments, and family houses</p>
                            <Link to="/residential" className='btn btn-accent'>View</Link>
                        </div>
                    </div>
                </div>


            
                <div className="col-lg-3 col-md-6">
                    <div className="category-card">
                        <div className="category-image">
                            <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600" alt="Commercial" />
                        </div>
                        <div className="category-content">
                            <h5>Commercial</h5>
                            <p>Office spaces, shops & business buildings</p>
                            <Link to="/commercial" className='btn btn-accent'>View</Link>
                        </div>
                    </div>
                </div>


            
                <div className="col-lg-3 col-md-6">
                    <div className="category-card">
                        <div className="category-image">
                            <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=600" alt="Land" />
                        </div>
                        <div className="category-content">
                            <h5>Land</h5>
                            <p>Plots, estates & development land Lorem, ipsum.</p>
                            <Link to="/land" className='btn btn-accent'>View</Link>
                        </div>
                    </div>
                </div>


            <div className="col-lg-3 col-md-6">
                <div className="category-card">
                    <div className="category-image">
                        <img src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=600" alt="Luxury" />
                    </div>
                    <div className="category-content">
                        <h5>Luxury</h5>
                        <p>Premium villas & high-end properties Lorem, ipsum.</p>
                        <Link to="/luxury" className='btn btn-accent'>View</Link>
                    </div>
                </div>
            </div>
        </div>
        </div>
    </section>
    </section>
    
  )
}
