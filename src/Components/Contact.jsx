import React from "react";

const ContactForm = () => {
  return (
    <section className="py-5 bg-light">
      <div className="container">
        <div className="row justify-content-center">
          
          <div className="col-lg-8">
            <div className="card border-0 shadow-lg rounded-4">
              <div className="card-body p-5">

                {/* Header */}
                <div className="text-center mb-4">
                  <h6 className="text-uppercase text-primary fw-bold">
                    Get In Touch
                  </h6>
                  <h2 className="fw-bold">
                    Send Us a Message
                  </h2>
                  <p className="text-muted">
                    We’d love to hear from you. Fill out the form below and our
                    team will get back to you shortly.
                  </p>
                </div>

                {/* Form */}
                <form>
                  <div className="row g-4">

                    {/* Name */}
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Full Name
                      </label>
                      <input
                        type="text"
                        className="form-control form-control-lg"
                        placeholder="Enter your name"
                        required
                      />
                    </div>

                    {/* Email */}
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Email Address
                      </label>
                      <input
                        type="email"
                        className="form-control form-control-lg"
                        placeholder="Enter your email"
                        required
                      />
                    </div>

                    {/* Phone */}
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        className="form-control form-control-lg"
                        placeholder="+234 801 234 5678"
                        required
                      />
                    </div>

                    {/* Dropdown */}
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Inquiry Type
                      </label>
                      <select className="form-select form-select-lg" required>
                        <option value="">Select an option</option>
                        <option>Property Purchase</option>
                        <option>Property Rent / Lease</option>
                        <option>Investment Opportunity</option>
                        <option>Property Management</option>
                        <option>General Inquiry</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div className="col-12">
                      <label className="form-label fw-semibold">
                        Message
                      </label>
                      <textarea
                        className="form-control form-control-lg"
                        rows="5"
                        placeholder="Write your message here..."
                        required
                      ></textarea>
                    </div>

                    {/* Button */}
                    <div className="col-12 text-center">
                      <button
                        type="submit"
                        className="btn btn-primary btn-lg px-5 mt-3"
                      >
                        Send Message
                      </button>
                    </div>

                  </div>
                </form>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactForm;