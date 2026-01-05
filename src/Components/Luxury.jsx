import React, { useMemo, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getProperties } from '../data/properties'
import { useFadeInOnScroll } from '../hooks/useFadeInOnScroll'

export default function Luxury() {
  const fadeInRef = useFadeInOnScroll();
  const luxury = [
    {id: 1, name: "Lekki Luxury Villa", location: "Lekki", locationLabel: "Lekki Phase 1, Lagos", price: "₦180,000,000", size: "5 Beds", type: "Villa", purpose: "For Sale", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"},
    {id: 2, name: "Ikoyi Penthouse", location: "Ikoyi", locationLabel: "Ikoyi, Lagos", price: "₦250,000,000", size: "4 Beds", type: "Penthouse", purpose: "For Sale", img: "https://images.unsplash.com/photo-1600585154340-8c6445a6d3ab"},
    {id: 3, name: "Banana Island Mansion", location: "Banana Island", locationLabel: "Banana Island, Lagos", price: "₦350,000,000", size: "6 Beds", type: "Mansion", purpose: "For Sale", img: "https://images.unsplash.com/photo-1600585154340-9d3ab2a4d5a0"}
  ]

  const [selectedType, setSelectedType] = useState('')
  const [selectedLocation, setSelectedLocation] = useState('')
  const [selectedPurpose, setSelectedPurpose] = useState('')
  const [items, setItems] = useState([])

  useEffect(() => {
    setItems(getProperties('luxury'))
  }, [])

  const types = useMemo(() => Array.from(new Set(items.map(l => l.type))), [items])
  const locations = useMemo(() => Array.from(new Set(items.map(l => l.location))), [items])
  const purposes = useMemo(() => Array.from(new Set(items.map(l => l.purpose))), [items])

  const filtered = items.filter(l => {
    if (selectedType && l.type !== selectedType) return false
    if (selectedLocation && l.location !== selectedLocation) return false
    if (selectedPurpose && l.purpose !== selectedPurpose) return false
    return true
  })
  return (
    <section ref={fadeInRef} className='fade-in-section fade-in-up'>
    <section className="hero text-center">
        <div className="container">
            <h1 className="display-5 fw-bold">Luxury Properties</h1>
            <p className="lead mt-3">Premium villas, penthouses & elite estates in top locations</p>
        </div>
    </section>

<section className="py-4 bg-white">
  <div className="container">
    <div className="row g-3">
      <div className="col-md-3">
        <select className="form-select" value={selectedType} onChange={e => setSelectedType(e.target.value)}>
          <option value="">All Types</option>
          {types.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>
      <div className="col-md-3">
        <select className="form-select" value={selectedLocation} onChange={e => setSelectedLocation(e.target.value)}>
          <option value="">All Locations</option>
          {locations.map(l => <option key={l} value={l}>{l}</option>)}
        </select>
      </div>
      <div className="col-md-3">
        <select className="form-select" value={selectedPurpose} onChange={e => setSelectedPurpose(e.target.value)}>
          <option value="">Any Purpose</option>
          {purposes.map(p => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>
      <div className="col-md-3 d-grid">
        <button className="btn btn-outline-secondary" onClick={() => { setSelectedType(''); setSelectedLocation(''); setSelectedPurpose(''); }}>Clear Filters</button>
      </div>
    </div>
  </div>
</section>


<section className="py-5">
  <div className="container">
    <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">
      {filtered.length > 0 ? (
        filtered.map(item => (
          <div className="col" key={item.id}>
            <div className="card property-card shadow-sm h-100">
              <img src={item.img} className="card-img-top" alt={item.name} />
              <div className="card-body d-flex flex-column">
                <span className="badge price-badge mb-2">{item.price}</span>
                <h5 className="card-title">{item.name}</h5>
                <p className="text-muted">{item.locationLabel}</p>
                <div className="d-flex justify-content-between small text-muted mb-3">
                  <span>🛏 {item.size}</span>
                  <span>🛁 6 Baths</span>
                  <span>🚗 4 Parking</span>
                </div>
                <Link to={`/luxury-details/${item.id}`} className="btn btn-warning mt-auto w-100">View Details →</Link>
              </div>
            </div>
          </div>
        ))
      ) : (
        <div className="col-12 text-center py-5">
          <p className="text-muted">No properties match your filters.</p>
        </div>
      )}
    </div>
  </div>
</section>
    </section>
  )
}
