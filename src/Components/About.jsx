import React from 'react'
import { useFadeInOnScroll } from '../hooks/useFadeInOnScroll'

export default function About() {
  const fadeInRef = useFadeInOnScroll();
  return (
    <>
        <section className="why-choose-us gen-section fade-in-section fade-in-up" ref={fadeInRef} id="services">
        <div className="container">
            <div className="row mb-5 text-center">
                <h2 className="fw-bold">Why Choose Celtine Properties</h2>
                <p className="text-muted">We deliver trust, value, and excellence in real estate</p>
            </div>

            <div className="row g-4">
                <div className="col-lg-3 col-md-6">
                    <div className="choose-card">
                        <div className="icon">🏠</div>
                        <h5>Wide Property Range</h5>
                        <p>From residential homes to commercial investments.</p>
                    </div>
                </div>

                <div className="col-lg-3 col-md-6">
                    <div className="choose-card">
                        <div className="icon">🤝</div>
                        <h5>Trusted Agents</h5>
                        <p>Experienced professionals you can rely on.</p>
                    </div>
                </div>

                <div className="col-lg-3 col-md-6">
                    <div className="choose-card">
                        <div className="icon">📈</div>
                        <h5>Smart Investments</h5>
                        <p>High-return opportunities in prime locations.</p>
                    </div>
                </div>

                <div className="col-lg-3 col-md-6">
                    <div className="choose-card">
                        <div className="icon">⭐</div>
                        <h5>Customer Satisfaction</h5>
                        <p>Your happiness is our top priority. Lorem, ipsum.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
    </>
  )
}
