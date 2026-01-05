import React from 'react'
import { useParams } from 'react-router-dom'
import { useFadeInOnScroll } from '../hooks/useFadeInOnScroll'

export default function ResidentDetail() {
  const fadeInRef = useFadeInOnScroll();
  const { id } = useParams()
  const residential = [
    {id: 1, name: "4 Bedroom Duplex", location: "Lekki Phase 1", region: "Lagos", price: "₦85,000,000", priceRange: "50-100", size: "4 Beds", type: "Duplex", imgMain: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c", images: ["https://images.unsplash.com/photo-1572120360610-d971b9b78825","https://images.unsplash.com/photo-1580587771525-78b9dba3b914"]},
    {id: 2, name: "3 Bedroom Apartment", location: "Ikeja GRA", region: "Lagos", price: "₦45,000,000", priceRange: "20-50", size: "3 Beds", type: "Apartment", imgMain: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c", images: ["https://images.unsplash.com/photo-1580587771525-78b9dba3b914","https://images.unsplash.com/photo-1572120360610-d971b9b78825"]},
    {id: 3, name: "Family Bungalow", location: "Ajah", region: "Lagos", price: "₦120,000,000", priceRange: "100+", size: "5 Beds", type: "Bungalow", imgMain: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914", images: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c","https://images.unsplash.com/photo-1572120360610-d971b9b78825"]}
  ]

  const item = residential.find(r => String(r.id) === String(id))

  if (!item) return (
    <div className="container py-5">
      <h3 className="text-center">Property not found</h3>
    </div>
  )

  return (
    <section ref={fadeInRef} className='fade-in-section fade-in-down'>
    <section className="container py-4">
  <div className="row g-3 property-gallery">
    <div className="col-lg-8">
      <img src={item.imgMain} className="img-fluid w-100" alt={item.name} />
    </div>
    <div className="col-lg-4">
      <div className="row g-3">
        {item.images.map((src,i) => (
          <div className="col-12" key={i}>
            <img src={src} className="img-fluid w-100" alt={`${item.name} ${i}`} />
          </div>
        ))}
      </div>
    </div>
  </div>
</section>


<section className="container py-4">
    <div className="row g-4">
        <div className="col-lg-8">
        <div className="feature-box mb-4">
            <h2>{item.name}</h2>
            <p className="text-muted">{item.location}, {item.region}</p>
            <div className="price-tag mb-3">{item.price}</div>

            <div className="d-flex gap-4 mb-4">
            <span>🛏 {item.size}</span>
            <span>🛁 3 Bathrooms</span>
            <span>🚗 1 Parking Space</span>
            </div>

            <p>
            {item.name} located at {item.location}. This property offers modern finishing, spacious living areas, and good security.
            </p>
        </div>

        <div className="feature-box">
            <h5>Property Features</h5>
            <ul className="row list-unstyled mt-3">
            <li className="col-md-6">✔ Swimming Pool</li>
            <li className="col-md-6">✔ 24/7 Security</li>
            <li className="col-md-6">✔ Fitted Kitchen</li>
            <li className="col-md-6">✔ Balcony</li>
            <li className="col-md-6">✔ Air Conditioning</li>
            <li className="col-md-6">✔ CCTV</li>
            </ul>
        </div>
        </div>

        
        <div className="col-lg-4">
        <div className="feature-box mb-4">
            <h5>Contact Agent</h5>
            <form className="mt-3">
            <input type="text" className="form-control mb-3" placeholder="Your Name" />
            <input type="email" className="form-control mb-3" placeholder="Your Email" />
            <input type="tel" className="form-control mb-3" placeholder="Phone Number" />
            <textarea className="form-control mb-3" rows="3" placeholder="Message"></textarea>
            <button className="btn btn-success w-100">Send Inquiry</button>
            </form>
        </div>

        <div className="feature-box">
            <h5>Property Summary</h5>
            <ul className="list-unstyled mt-3">
            <li><strong>Type:</strong> {item.type}</li>
            <li><strong>Price Range:</strong> {item.priceRange}</li>
            <li><strong>Location:</strong> {item.location}</li>
            <li><strong>Region:</strong> {item.region}</li>
            </ul>
        </div>
        </div>

    </div>
</section>
    </section>
  )
}
