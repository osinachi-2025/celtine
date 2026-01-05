import React from "react";
import { useFadeInOnScroll } from "../hooks/useFadeInOnScroll";


const services = [
  {
    id: 1,
    title: "Property Sales",
    description:
      "We help clients buy and sell residential and commercial properties with transparency, efficiency, and maximum return on investment.",
    icon: "🏠",
  },
  {
    id: 2,
    title: "Property Leasing",
    description:
      "Flexible leasing solutions for individuals and businesses, ensuring secure agreements and well-managed properties.",
    icon: "📄",
  },
  {
    id: 3,
    title: "Real Estate Investment",
    description:
      "Strategic real estate investment opportunities designed to deliver sustainable long-term growth and profitability.",
    icon: "📈",
  },
  {
    id: 4,
    title: "Property Development",
    description:
      "From land acquisition to project execution, we develop high-quality properties in prime locations.",
    icon: "🏗️",
  },
  {
    id: 5,
    title: "Property Management",
    description:
      "Comprehensive property management services that protect assets and enhance value for property owners.",
    icon: "🔑",
  },
  {
    id: 6,
    title: "Consultancy & Advisory",
    description:
      "Expert real estate advisory services to guide clients in making informed property and investment decisions.",
    icon: "💼",
  },
];

const Services = () => {
  const ref = useFadeInOnScroll();
  return (
    <section className="py-5 bg-light fade-in-section fade-in-up" ref={ref}>
      <div className="container">
        
        {/* Section Header */}
        <div className="text-center mb-5">
          <h6 className="text-uppercase text-primary fw-bold">
            Our Services
          </h6>
          <h2 className="fw-bold">
            What We Offer
          </h2>
          <p className="text-muted mt-2">
            Comprehensive real estate solutions tailored to your needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="row g-4">
          {services.map((service) => (
            <div className="col-lg-4 col-md-6" key={service.id}>
              <div className="card h-100 border-0 shadow-sm text-center p-4">
                
                <div className="display-4 mb-3">
                  {service.icon}
                </div>

                <h5 className="fw-bold mb-2">
                  {service.title}
                </h5>

                <p className="text-muted">
                  {service.description}
                </p>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
