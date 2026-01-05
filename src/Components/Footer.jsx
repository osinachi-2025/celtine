import React from 'react'

export default function Footer() {
  return (
    <>
    <footer className="site-footer">
        <div className="container">
            <div className="row g-4">
                <div className="col-lg-4 col-md-6">
                    <div className="footer-brand">Celtine<span className="text-accent">Properties Investment Ltd</span></div>
                    <p className="mt-3">Your trusted partner for buying, selling, and investing in premium real estate across Nigeria.</p>
                </div>

                <div className="col-lg-2 col-md-6">
                    <h5>Company</h5>
                    <a href="#">About Us</a>
                    <a href="#">Services</a>
                    <a href="#">Careers</a>
                    <a href="#">Contact</a>
                </div>

                <div className="col-lg-3 col-md-6">
                    <h5>Properties</h5>
                    <a href="#">Residential</a>
                    <a href="#">Commercial</a>
                    <a href="#">Land</a>
                    <a href="#">Luxury Homes</a>
                </div>

                <div className="col-lg-3 col-md-6">
                    <h5>Contact</h5>
                    <p>📍 Ashamu Estate Bucknor, Ejigbo,Lagos, Nigeria</p>
                    <p>📞 +234 800 000 0000</p>
                    <p>✉️ info@celtineproperties.com</p>
                </div>

            </div>

            <div className="footer-bottom mt-4">
                © 2025 Celtine Properties Ltd. All rights reserved.
            </div>
        </div>
    </footer>
    </>
  )
}
