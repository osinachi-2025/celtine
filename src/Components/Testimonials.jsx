import React from 'react'
import { useFadeInOnScroll } from '../hooks/useFadeInOnScroll'

export default function Testimonials() {
  const fadeInRef = useFadeInOnScroll();
  return (
    <>
        <section className="testimonials gen-section fade-in-section fade-in-up" ref={fadeInRef} id="testimonials">
        <div className="container">
            <div className="text-center mb-5">
                <h2 className="fw-bold">What Our Clients Say</h2>
            </div>

            <div className="row g-4">
                <div className="col-md-4">
                    <div className="testimonial-card">
                        <p>“Celtine Properties helped me find my dream home effortlessly.”</p>
                        <h6>- Sarah A.</h6>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="testimonial-card">
                        <p>“Professional service and excellent investment advice.”</p>
                        <h6>- Michael O.</h6>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="testimonial-card">
                        <p>“Trustworthy agents and smooth transaction process.”</p>
                        <h6>- Chinedu K.</h6>
                    </div>
                </div>
            </div>
        </div>
    </section>
    </>
  )
}
