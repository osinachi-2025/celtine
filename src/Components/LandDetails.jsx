import React from 'react'
import { useParams } from 'react-router-dom'
import { useFadeInOnScroll } from '../hooks/useFadeInOnScroll'

export default function LandDetails() {
  const fadeInRef = useFadeInOnScroll();
  const { id } = useParams()
  const land = [
    {id: 1, name: "600sqm Residential Plot", locationLabel: "Lekki-Epe Expressway, Lagos", price: "₦25,000,000", size: "600 sqm", doc: "C of O", imageMain: "https://images.unsplash.com/photo-1597262975002-c5c3b14bbd62", images: ["https://images.unsplash.com/photo-1500534314209-a25ddb2bd429","https://images.unsplash.com/photo-1527061011665-3652c757a4d4"]},
    {id: 2, name: "Affordable Land", locationLabel: "Epe, Lagos", price: "₦12,000,000", size: "450 sqm", doc: "Excision", imageMain: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429", images: ["https://images.unsplash.com/photo-1597262975002-c5c3b14bbd62","https://images.unsplash.com/photo-1527061011665-3652c757a4d4"]},
    {id: 3, name: "Large Commercial Plot", locationLabel: "Ibadan Expressway", price: "₦40,000,000", size: "1256 sqm", doc: "Governor's Consent", imageMain: "https://images.unsplash.com/photo-1527061011665-3652c757a4d4", images: ["https://images.unsplash.com/photo-1597262975002-c5c3b14bbd62","https://images.unsplash.com/photo-1500534314209-a25ddb2bd429"]}
  ]

  const item = land.find(l => String(l.id) === String(id))

  if (!item) {
    return (
      <div className="container py-5">
        <h3 className="text-center">Property not found</h3>
      </div>
    )
  }

  return (
    <section ref={fadeInRef} className='fade-in-section'>
    <section className="container py-4">
  <div className="row g-3 gallery">
    <div className="col-lg-8">
      <img src={item.imageMain} className="img-fluid w-100" alt="Land Property" />
    </div>
    <div className="col-lg-4">
      <div className="row g-3">
        {item.images.map((src, i) => (
          <div className="col-12" key={i}>
            <img src={src} className="img-fluid w-100" alt={`Land ${i}`} />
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
          <span>📏 {item.size}</span>
          <span>📄 {item.doc}</span>
          <span>🌳 Near Main Road</span>
        </div>

        <p>
          {item.name} located at {item.locationLabel}. It has proper documentation ({item.doc}), good road access, and is in a fast-growing neighborhood with investment potential.
        </p>
      </div>

      <div className="info-box">
        <h5>Land Features</h5>
        <ul className="row list-unstyled mt-3">
          <li className="col-md-6">✔ Flat Terrain</li>
          <li className="col-md-6">✔ Accessible Road</li>
          <li className="col-md-6">✔ Fenced</li>
          <li className="col-md-6">✔ Electricity Nearby</li>
          <li className="col-md-6">✔ Water Access</li>
          <li className="col-md-6">✔ Investment Potential</li>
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
          <button className="btn btn-success w-100">Send Inquiry</button>
        </form>
      </div>

      <div className="info-box">
        <h5>Property Summary</h5>
        <ul className="list-unstyled mt-3">
          <li><strong>Type:</strong> Land</li>
          <li><strong>Status:</strong> For Sale</li>
          <li><strong>Location:</strong> {item.locationLabel}</li>
          <li><strong>Documentation:</strong> {item.doc}</li>
        </ul>
      </div>
    </div>

  </div>
</section>
    </section>
  )
}
