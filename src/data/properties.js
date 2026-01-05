const STORAGE_KEY = 'properties'

const initial = {
  residential: [
    {id: 1, name: "4 Bedroom Duplex", location: "Lekki Phase 1", region: "Lagos", price: "₦85,000,000", priceRange: "50-100", size: "4 Beds", type: "Duplex", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"},
    {id: 2, name: "3 Bedroom Apartment", location: "Ikeja GRA", region: "Lagos", price: "₦45,000,000", priceRange: "20-50", size: "3 Beds", type: "Apartment", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"},
    {id: 3, name: "Family Bungalow", location: "Ajah", region: "Lagos", price: "₦120,000,000", priceRange: "100+", size: "5 Beds", type: "Bungalow", img: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914"}
  ],
  commercial: [
    {id: 1, name: "Modern Office Space", location: "Victoria Island", region: "Lagos", price: "₦15,000,000 / Year", size: "350 sqm", type: "Office Space", purpose: "For Rent", img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d"},
    {id: 2, name: "Shopping Plaza", location: "Ikeja", region: "Lagos", price: "₦250,000,000", size: "Multiple Units", type: "Plaza", purpose: "For Sale", img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e"},
    {id: 3, name: "Industrial Warehouse", location: "Gwagwalada", region: "Abuja", price: "₦8,000,000 / Year", size: "1,000 sqm", type: "Warehouse", purpose: "For Rent", img: "https://images.unsplash.com/photo-1581091012184-7d44b2b1f66a"}
  ],
  land: [
    {id: 1, name: "600sqm Residential Plot", location: "Lekki", locationLabel: "Lekki-Epe Expressway, Lagos", price: "₦25,000,000", size: "600 sqm", type: "Residential Plot", doc: "C of O", img: "https://images.unsplash.com/photo-1597262975002-c5c3b14bbd62"},
    {id: 2, name: "Affordable Land", location: "Epe", locationLabel: "Epe, Lagos", price: "₦12,000,000", size: "450 sqm", type: "Residential Plot", doc: "Excision", img: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429"},
    {id: 3, name: "Large Commercial Plot", location: "Ibadan", locationLabel: "Ibadan Expressway", price: "₦40,000,000", size: "1256 sqm", type: "Commercial Plot", doc: "Governor's Consent", img: "https://images.unsplash.com/photo-1527061011665-3652c757a4d4"}
  ],
  luxury: [
    {id: 1, name: "Lekki Luxury Villa", location: "Lekki", locationLabel: "Lekki Phase 1, Lagos", price: "₦180,000,000", size: "5 Beds", type: "Villa", purpose: "For Sale", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"},
    {id: 2, name: "Ikoyi Penthouse", location: "Ikoyi", locationLabel: "Ikoyi, Lagos", price: "₦250,000,000", size: "4 Beds", type: "Penthouse", purpose: "For Sale", img: "https://images.unsplash.com/photo-1600585154340-8c6445a6d3ab"},
    {id: 3, name: "Banana Island Mansion", location: "Banana Island", locationLabel: "Banana Island, Lagos", price: "₦350,000,000", size: "6 Beds", type: "Mansion", purpose: "For Sale", img: "https://images.unsplash.com/photo-1600585154340-9d3ab2a4d5a0"}
  ]
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return initial
    return JSON.parse(raw)
  } catch (e) {
    return initial
  }
}

function save(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function getProperties(category) {
  const all = load()
  return all[category] ? all[category].slice() : []
}

export function addProperty(category, item) {
  const all = load()
  const list = all[category] || []
  const newItem = { ...item, id: Date.now() }
  all[category] = [newItem, ...list]
  save(all)
  return newItem
}

export function replaceProperties(category, items) {
  const all = load()
  all[category] = items
  save(all)
}

export default { getProperties, addProperty, replaceProperties }
