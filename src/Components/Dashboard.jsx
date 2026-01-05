import React, { useState } from 'react'
import { addProperty } from '../data/properties'
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const [category, setCategory] = useState('residential')
  const [name, setName] = useState('')
  const [location, setLocation] = useState('')
  const [price, setPrice] = useState('')
  const [size, setSize] = useState('')
  const [type, setType] = useState('')
  const [docOrPurpose, setDocOrPurpose] = useState('')
  const [img, setImg] = useState('')
  const nav = useNavigate()

  function handleAdd(e) {
    e.preventDefault()
    const payload = {
      name,
      location,
      locationLabel: location,
      price,
      size,
      type,
      img: img || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c'
    }
    if (category === 'land') payload.doc = docOrPurpose
    if (category === 'commercial' || category === 'luxury') payload.purpose = docOrPurpose
    addProperty(category, payload)
    // simple UX: navigate to the category page
    if (category === 'residential') nav('/residential')
    if (category === 'commercial') nav('/commercial')
    if (category === 'land') nav('/land')
    if (category === 'luxury') nav('/luxury')
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <h3>Add Property</h3>
          <form onSubmit={handleAdd}>
            <div className="mb-3">
              <label className="form-label">Category</label>
              <select className="form-select" value={category} onChange={e => setCategory(e.target.value)}>
                <option value="residential">Residential</option>
                <option value="commercial">Commercial</option>
                <option value="land">Land</option>
                <option value="luxury">Luxury</option>
              </select>
            </div>

            <input className="form-control mb-3" value={name} onChange={e => setName(e.target.value)} placeholder="Title / Name" />
            <input className="form-control mb-3" value={location} onChange={e => setLocation(e.target.value)} placeholder="Location" />
            <input className="form-control mb-3" value={price} onChange={e => setPrice(e.target.value)} placeholder="Price" />
            <input className="form-control mb-3" value={size} onChange={e => setSize(e.target.value)} placeholder="Size / Beds" />
            <input className="form-control mb-3" value={type} onChange={e => setType(e.target.value)} placeholder="Type (e.g., Duplex, Villa)" />
            <input className="form-control mb-3" value={docOrPurpose} onChange={e => setDocOrPurpose(e.target.value)} placeholder={category === 'land' ? 'Documentation (e.g., C of O)' : 'Purpose (For Sale / For Rent)'} />
            <input className="form-control mb-3" value={img} onChange={e => setImg(e.target.value)} placeholder="Image URL (optional)" />

            <div className="d-grid">
              <button className="btn btn-success">Add Property</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
