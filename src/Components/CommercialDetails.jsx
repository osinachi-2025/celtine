import React from 'react'
import { useParams } from 'react-router-dom'
import { useFadeInOnScroll } from '../hooks/useFadeInOnScroll'

export default function CommercialDetails() {
  const fadeInRef = useFadeInOnScroll();
  const { id } = useParams()
  const commercial = [
    {id: 1, name: "Modern Office Space", location: "Victoria Island", region: "Lagos", price: "₦15,000,000 / Year", size: "350 sqm", type: "Office Space", purpose: "For Rent", imgMain: "https://images.unsplash.com/photo-1497366216548-37526070297c", images: ["https://images.unsplash.com/photo-1521737604893-d14cc237f11d","https://images.unsplash.com/photo-1503387762-592deb58ef4e"]},
    {id: 2, name: "Shopping Plaza", location: "Ikeja", region: "Lagos", price: "₦250,000,000", size: "Multiple Units", type: "Plaza", purpose: "For Sale", imgMain: "https://images.unsplash.com/photo-1503387762-592deb58ef4e", images: ["https://images.unsplash.com/photo-1521737604893-d14cc237f11d","https://images.unsplash.com/photo-1497366216548-37526070297c"]},
    {id: 3, name: "Industrial Warehouse", location: "Gwagwalada", region: "Abuja", price: "₦8,000,000 / Year", size: "1,000 sqm", type: "Warehouse", purpose: "For Rent", imgMain: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d", images: ["https://images.unsplash.com/photo-1503387762-592deb58ef4e","https://images.unsplash.com/photo-1497366216548-37526070297c"]}
  ]

  const item = commercial.find(c => String(c.id) === String(id))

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
      <img src={item.imgMain} className="img-fluid w-100" alt="Commercial Property" />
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
        <p className="text-muted">{item.location}, {item.region}</p>
        <div className="price-tag mb-3">{item.price}</div>

        <div className="d-flex flex-wrap gap-4 mb-4">
          <span>🏢 {item.size}</span>
          <span>{item.purpose === 'For Rent' ? '🚗 Parking' : '🏬 Units'}</span>
          <span>⚡ 24/7 Power Supply</span>
        </div>

        <p>
          {item.name} located in {item.location}. Features and amenities are tailored for commercial operations including good access and services.
        </p>
      </div>

      <div className="info-box">
        <h5>Commercial Features</h5>
        <ul className="row list-unstyled mt-3">
          <li className="col-md-6">✔ Elevator Access</li>
          <li className="col-md-6">✔ Backup Generator</li>
          <li className="col-md-6">✔ Fire Safety System</li>
          <li className="col-md-6">✔ Central Air Conditioning</li>
          <li className="col-md-6">✔ High-Speed Internet Ready</li>
          <li className="col-md-6">✔ 24/7 Security</li>
        </ul>
      </div>
    </div>

    
    <div className="col-lg-4">
      <div className="info-box mb-4">
        <h5>Request Inspection</h5>
        <form className="mt-3">
          <input type="text" className="form-control mb-3" placeholder="Company / Your Name" />
          <input type="email" className="form-control mb-3" placeholder="Email Address" />
          <input type="tel" className="form-control mb-3" placeholder="Phone Number" />
          <select className="form-select mb-3">
            <option>Inspection Type</option>
            <option>Physical Inspection</option>
            <option>Virtual Tour</option>
          </select>
          <textarea className="form-control mb-3" rows="3" placeholder="Message"></textarea>
          <button className="btn btn-primary w-100">Submit Request</button>
        </form>
      </div>

      <div className="info-box">
        <h5>Property Summary</h5>
        <ul className="list-unstyled mt-3">
          <li><strong>Category:</strong> Commercial</li>
          <li><strong>Type:</strong> {item.type}</li>
          <li><strong>Status:</strong> {item.purpose}</li>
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
