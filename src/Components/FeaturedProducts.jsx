import React from 'react'
import { Link } from 'react-router-dom'
import { useFadeInOnScroll } from '../hooks/useFadeInOnScroll'

export default function FeaturedProducts() {
  const fadeInRef = useFadeInOnScroll();
  return (
    <>
        <section className="featured-properties gen-section fade-in-section fade-in-up" ref={fadeInRef}>
        <div className="container">
            <div className="text-center mb-5">
                <h2 className="fw-bold">Featured Properties</h2>
                <p className="text-muted">Hand-picked premium listings</p>
            </div>

            <div className="row g-4">
                <div className="col-lg-4 col-md-6">
                    <div className="property-card">
                        <div className="category-image">
                            <img src="https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?q=80&w=800" alt="Property" />
                        </div>
                        <div className="p-3">
                            <h5>Modern Family Home</h5>
                            <p className="text-muted">Lekki, Lagos</p>
                            <strong className="text-accent">₦120,000,000</strong>
                            <div className="booking-btn mt-3">
                                <Link to = '/form' className='btn btn-outline-primary mr-4'>Book For Inspection</Link>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-lg-4 col-md-6">
                    <div className="property-card">
                        <div className="category-image">
                            <img src="https://images.unsplash.com/photo-1599423300746-b62533397364?q=80&w=800" alt="Property" />
                        </div>
                        <div className="p-3">
                            <h5>Luxury Villa</h5>
                            <p className="text-muted">Ikoyi, Lagos</p>
                            <strong className="text-accent">₦450,000,000</strong>
                            <div className="booking-btn mt-3">
                                <Link to = '/form' className='btn btn-outline-primary mr-4'>Book For Inspection</Link>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-lg-4 col-md-6">
                    <div className="property-card">
                        <div className="category-image">
                            <img src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=800" alt="Property" />
                        </div>
                        <div className="p-3">
                            <h5>Commercial Complex</h5>
                            <p className="text-muted">Victoria Island</p>
                            <strong className="text-accent">₦780,000,000</strong>
                            <div className="booking-btn mt-3">
                                <Link to = '/form' className='btn btn-outline-primary mr-4'>Book For Inspection</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    </>
  )
}
