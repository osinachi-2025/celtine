
import React from 'react'
import { useParams } from 'react-router-dom'
import { useFadeInOnScroll } from '../hooks/useFadeInOnScroll'

export default function LuxuryDetails() {
  const fadeInRef = useFadeInOnScroll();
  const { id } = useParams()
  const luxury = [
    {id: 1, name: "Lekki Luxury Villa", locationLabel: "Lekki Phase 1, Lagos", price: "₦180,000,000", size: "5 Beds", type: "Villa", purpose: "For Sale", imgMain: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c", images: ["https://images.unsplash.com/photo-1600585154340-8c6445a6d3ab","https://images.unsplash.com/photo-1600585154340-9d3ab2a4d5a0"]},
    {id: 2, name: "Ikoyi Penthouse", locationLabel: "Ikoyi, Lagos", price: "₦250,000,000", size: "4 Beds", type: "Penthouse", purpose: "For Sale", imgMain: "https://images.unsplash.com/photo-1600585154340-8c6445a6d3ab", images: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c","https://images.unsplash.com/photo-1600585154340-9d3ab2a4d5a0"]},
    {id: 3, name: "Banana Island Mansion", locationLabel: "Banana Island, Lagos", price: "₦350,000,000", size: "6 Beds", type: "Mansion", purpose: "For Sale", imgMain: "https://images.unsplash.com/photo-1600585154340-9d3ab2a4d5a0", images: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c","https://images.unsplash.com/photo-1600585154340-8c6445a6d3ab"]}
  ]

  const item = luxury.find(l => String(l.id) === String(id))

  if (!item) return (
    <div className="container py-5">
      <h3 className="text-center">Property not found</h3>
    </div>
  )

  return (
    <section ref={fadeInRef} className='fade-in-section'>
    <section className="container py-4">
  <div className="row g-3 gallery">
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
      <div className="info-box mb-4">
        <h2>{item.name}</h2>
        <p className="text-muted">{item.locationLabel}</p>
        <div className="price-tag mb-3">{item.price}</div>

        <div className="d-flex flex-wrap gap-4 mb-4">
          <span>🛏 {item.size}</span>
          <span>🛁 6 Bathrooms</span>
          <span>🚗 4 Parking</span>
          <span>🌊 Swimming Pool</span>
        </div>

        <p>
          {item.name} in {item.locationLabel}. Designed with modern architecture, expansive living spaces, private pool, landscaped gardens, and top-class security.
        </p>
      </div>

      <div className="info-box">
        <h5>Luxury Features</h5>
        <ul className="row list-unstyled mt-3">
          <li className="col-md-6">✔ Private Pool</li>
          <li className="col-md-6">✔ Landscaped Garden</li>
          <li className="col-md-6">✔ Home Theater</li>
          <li className="col-md-6">✔ Smart Home System</li>
          <li className="col-md-6">✔ 24/7 Security</li>
          <li className="col-md-6">✔ Fully Fitted Kitchen</li>
        </ul>
      </div>
    </div>

    
    <div className="col-lg-4">
      <div className="info-box mb-4">
        <h5>Contact Agent</h5>
        <form className="mt-3">
          <input type="text" className="form-control mb-3" placeholder="Your Name" />
          <input type="email" className="form-control mb-3" placeholder="Your Email" />
          <input type="tel" className="form-control mb-3" placeholder="Phone Number" />
          <textarea className="form-control mb-3" rows="3" placeholder="Message"></textarea>
          <button className="btn btn-warning w-100">Send Inquiry</button>
        </form>
      </div>

      <div className="info-box">
        <h5>Property Summary</h5>
        <ul className="list-unstyled mt-3">
          <li><strong>Type:</strong> {item.type}</li>
          <li><strong>Status:</strong> {item.purpose}</li>
          <li><strong>Location:</strong> {item.locationLabel}</li>
          <li><strong>Luxury Category:</strong> Premium</li>
        </ul>
      </div>
    </div>

  </div>
</section>
    </section>
  )
}
