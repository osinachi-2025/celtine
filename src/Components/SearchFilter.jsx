import React from 'react'

export default function SearchFilter() {


  const nigeriaData = {
    Lagos: {
      Ikeja: ["Alausa", "Opebi", "Maryland"],
      Surulere: ["Aguda", "Ijesha", "Bode Thomas"],
      EtiOsa: ["Lekki Phase 1", "Ajah", "Victoria Island"],
    },
    Abuja: {
      Municipal: ["Wuse", "Garki", "Central Area"],
      Bwari: ["Kubwa", "Dutse", "Byazhin"],
      Gwagwalada: ["Zuba", "Paikon Kore", "Quarters"],
    },
    Rivers: {
      "Port Harcourt": ["GRA", "D-Line", "Rumuola"],
      ObioAkpor: ["Rumuokoro", "Choba", "Alakahia"],
      Eleme: ["Onne", "Ebubu", "Alesa"],
    },
  };
}

export default function LocationFilter() {
  const [state, setState] = useState("");
  const [lga, setLga] = useState("");
  const [area, setArea] = useState("");

  const states = Object.keys(nigeriaData);
  const lgas = state ? Object.keys(nigeriaData[state]) : [];
  const areas = state && lga ? nigeriaData[state][lga] : [];

  return (
    <div className="container">
        <div className="card shadow filter-card">
            <div className="card-body">
                <h4 className="mb-4 text-center">Nigeria Property Location Filter</h4>


            <div className="row g-3">
                <div className="col-md-4">
                <label className="form-label">State</label>
                <select id="stateSelect" className="form-select">
                <option value="">Select State</option>
                </select>
                </div>


                <div className="col-md-4">
                <label className="form-label">Local Government (LGA)</label>
                <select id="lgaSelect" className="form-select" disabled>
                <option value="">Select LGA</option>
                </select>
                </div>


                <div className="col-md-4">
                <label className="form-label">Area</label>
                <select id="areaSelect" className="form-select" disabled>
                <option value="">Select Area</option>
                </select>
                </div>
            </div>
            </div>
        </div>
    </div>
  )
}
