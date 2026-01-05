import React from 'react'
import { useFadeInOnScroll } from '../hooks/useFadeInOnScroll';

export default function About2() {
  const fadeInRef = useFadeInOnScroll();

 return (
    <section className="py-5 bg-light fade-in-section fade-in-up" ref={fadeInRef}>
      <div className="container">
        <div className="row align-items-center">
          
          {/* Text Content */}
          <div className="col-lg-6 mb-4 mb-lg-0">
            <h6 className="text-uppercase text-primary fw-bold">
              About Us
            </h6>
            <h2 className="fw-bold mb-3">
              Celtine Properties Invest Limited
            </h2>

            <p className="text-muted">
              Celtine Properties Invest Limited is a forward-thinking real estate
              investment and property development company dedicated to
              transforming the property landscape with integrity, innovation,
              and excellence.
            </p>

            <p className="text-muted">
              We specialize in acquiring, developing, and managing high-value
              residential, commercial, and mixed-use properties in strategic
              locations that deliver long-term value to our clients and
              partners.
            </p>

            <p className="text-muted">
              Our commitment to transparency, quality construction, and
              client-centric service ensures that every investment and property
              journey with us is seamless, secure, and rewarding.
            </p>

            <button className="btn btn-primary mt-3">
              Learn More
            </button>
          </div>

          {/* Image / Visual Section */}
          <div className="col-lg-6">
            <div className="card shadow border-0">
              <img
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa"
                alt="Real Estate"
                className="img-fluid rounded"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
