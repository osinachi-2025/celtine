import React, { useMemo, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getProperties } from '../data/properties'
import { useFadeInOnScroll } from '../hooks/useFadeInOnScroll'

export default function Commercial() {
    const fadeInRef = useFadeInOnScroll();
    const [commercial, setCommercial] = useState([])
    const [selectedType, setSelectedType] = useState('')
    const [selectedLocation, setSelectedLocation] = useState('')
    const [selectedPurpose, setSelectedPurpose] = useState('')

    useEffect(() => {
      setCommercial(getProperties('commercial'))
    }, [])

    const types = useMemo(() => Array.from(new Set(commercial.map(c => c.type))), [commercial])
    const locations = useMemo(() => Array.from(new Set(commercial.map(c => c.location))), [commercial])
    const purposes = useMemo(() => Array.from(new Set(commercial.map(c => c.purpose))), [commercial])

    const filtered = commercial.filter(c => {
      if (selectedType && c.type !== selectedType) return false
      if (selectedLocation && c.location !== selectedLocation) return false
      if (selectedPurpose && c.purpose !== selectedPurpose) return false
      return true
    })

  return (
    <section ref={fadeInRef} className='fade-in-section fade-in-up'>
    <section className="hero text-center">
  <div className="container">
    <h1 className="display-5 fw-bold">Commercial Properties</h1>
    <p className="lead mt-3">Offices, plazas, warehouses & retail spaces in prime business locations</p>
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
                <span className="badge price-badge1 mb-2">{item.price}</span>
                <h5 className="card-title">{item.name}</h5>
                <p className="text-muted">{item.location}, {item.region}</p>
                <div className="d-flex justify-content-between small text-muted mb-3">
                  <span>{item.size}</span>
                  <span>{item.purpose === 'For Rent' ? '🚗 Parking' : '🏬 Units'}</span>
                </div>
                <Link to={`/commercial-details/${item.id}`} className="btn btn-primary mt-auto w-100">View Details →</Link>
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
