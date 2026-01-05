import React, { useMemo, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getProperties } from '../data/properties'
import { useFadeInOnScroll } from '../hooks/useFadeInOnScroll'

export default function Land() {
    const fadeInRef = useFadeInOnScroll();
    const [land, setLand] = useState([])
    const [selectedType, setSelectedType] = useState('')
    const [selectedLocation, setSelectedLocation] = useState('')
    const [selectedDoc, setSelectedDoc] = useState('')

    useEffect(() => {
      setLand(getProperties('land'))
    }, [])

    const types = useMemo(() => Array.from(new Set(land.map(l => l.type))), [land])
    const locations = useMemo(() => Array.from(new Set(land.map(l => l.location))), [land])
    const docs = useMemo(() => Array.from(new Set(land.map(l => l.doc))), [land])

    const filtered = land.filter(item => {
      if (selectedType && item.type !== selectedType) return false
      if (selectedLocation && item.location !== selectedLocation) return false
      if (selectedDoc && item.doc !== selectedDoc) return false
      return true
    })

  return (
    <section ref={fadeInRef} className='fade-in-section fade-in-up'>
    <section className="hero text-center">
  <div className="container">
    <h1 className="display-5 fw-bold">Land for Sale</h1>
    <p className="lead mt-3">Residential & commercial plots in fast-growing locations</p>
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
        <select className="form-select" value={selectedDoc} onChange={e => setSelectedDoc(e.target.value)}>
          <option value="">Any Documentation</option>
          {docs.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>
      <div className="col-md-3 d-grid">
        <button className="btn btn-outline-secondary" onClick={() => { setSelectedType(''); setSelectedLocation(''); setSelectedDoc(''); }}>Clear Filters</button>
      </div>
    </div>
  </div>
</section>


<section className="py-5">
  <div className="container">
    <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">
      {filtered.length === 0 && (
        <div className="col">
          <div className="alert alert-info">No properties match your filters.</div>
        </div>
      )}
      {filtered.map(item => (
        <div className="col" key={item.id}>
          <div className="card land-card shadow-sm h-100">
            <img src={item.image} className="card-img-top" alt={item.name} />
            <div className="card-body d-flex flex-column">
              <span className="badge price-badge2 mb-2">{item.price}</span>
              <h5 className="card-title">{item.name}</h5>
              <p className="text-muted">{item.locationLabel}</p>
              <div className="small text-muted mb-3">📄 {item.doc}</div>
              <Link to={`/land-details/${item.id}`} className='btn btn-outline-success mt-auto w-100'>View Details</Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
    </section>
  )
}
