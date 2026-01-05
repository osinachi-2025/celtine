import React from 'react'

export default function Hero() {
  return (
    <>
        <section className="hero-section">
        <div className="container">
            <div className="row align-items-center min-vh-75">

                <div className="col-lg-6 hero-content">
                    <span className="hero-badge">Trusted Real Estate Company</span>
                    <h1 className="hero-title">
                        Find Your Perfect <span>Home & Investment</span>
                    </h1>
                    <p className="hero-text">
                        Celtine Properties Ltd helps you buy, sell, and invest in
                        premium properties with confidence and ease.
                    </p>

                    <div className="hero-buttons">
                        <a href="#" className="btn btn-accent btn-lg">Browse Properties</a>
                        <a href="#" className="btn btn-outline-light btn-lg ms-lg-3 mt-3 mt-lg-0">
                            Contact Agent
                        </a>
                    </div>
                </div>

                <div className="col-lg-6 text-center mt-5 mt-lg-0">
                    <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600"
                        alt="Luxury Home"
                        className="img-fluid hero-image" />
                </div>

            </div>
        </div>
    </section>
    </>
  )
}
