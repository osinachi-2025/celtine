import React, { useMemo, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getProperties } from '../data/properties'
import { useFadeInOnScroll } from '../hooks/useFadeInOnScroll'  

export default function Residential() {
  const fadeInRef = useFadeInOnScroll();
  const [residential, setResidential] = useState([])
  const [selectedType, setSelectedType] = useState('')
  const [selectedLocation, setSelectedLocation] = useState('')
  const [selectedPrice, setSelectedPrice] = useState('')

  useEffect(() => {
    setResidential(getProperties('residential'))
  }, [])

  const types = useMemo(() => Array.from(new Set(residential.map(r => r.type))), [residential])
  const locations = useMemo(() => Array.from(new Set(residential.map(r => r.location))), [residential])
  const prices = useMemo(() => Array.from(new Set(residential.map(r => r.priceRange))), [residential])

  const filtered = residential.filter(r => {
    if (selectedType && r.type !== selectedType) return false
    if (selectedLocation && r.location !== selectedLocation) return false
    if (selectedPrice && r.priceRange !== selectedPrice) return false
    return true
  })

  return (
    <section ref={fadeInRef} className='fade-in-section fade-in-up'>
    <section className="hero text-center">
  <div className="container">
    <h1 className="display-5 fw-bold">Residential Properties</h1>
    <p className="lead mt-3">Discover apartments, duplexes, and family homes in prime locations</p>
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
        <select className="form-select" value={selectedPrice} onChange={e => setSelectedPrice(e.target.value)}>
          <option value="">Any Price</option>
          {prices.map(p => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>
      <div className="col-md-3 d-grid">
        <button className="btn btn-outline-secondary" onClick={() => { setSelectedType(''); setSelectedLocation(''); setSelectedPrice(''); }}>Clear Filters</button>
      </div>
    </div>
  </div>
</section>


<section className="py-5">
  <div className="container">
    <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">
      {filtered.length > 0 ? (
        filtered.map(item => (
          <div className="col-lg-4 col-md-6" key={item.id}>
            <div className="card property-card shadow-sm">
              <img src={item.img} className="card-img-top" alt={item.name} />
              <div className="card-body">
                <span className="badge badge-price mb-2">{item.price}</span>
                <h5 className="card-title mt-2">{item.name}</h5>
                <p className="card-text text-muted">{item.location}, {item.region}</p>
                <div className="d-flex justify-content-between text-muted small mb-3">
                  <span>{item.size}</span>
                  <span>🛁 3 Baths</span>
                  <span>🚗 1 Parking</span>
                </div>
                <Link to={`/property-details/${item.id}`} className='btn btn-success w-100 d-flex justify-content-center align-items-center gap-2'>
                  <span>View Details</span>
                  <span>→</span>
                </Link>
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
