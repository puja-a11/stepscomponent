import React, { useState } from 'react';
import contact from '../Images/contact.jpg';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Contact Us</h2>

      <div className="row align-items-center">
        {/* Left Column - Image */}
        <div className="col-md-6 text-center">
          <img
            src={contact}
            alt="Contact"
            className="img-fluid"
            style={{
              width: '100%',
              height: '400px',
              objectFit: 'cover',
              borderRadius: '10px'
            }}
          />
        </div>

        {/* Right Column - Form */}
        <div className="col-md-6">
          <form onSubmit={handleSubmit} style={{ maxWidth: '100%' }}>
            <div className="mb-3 text-center">
              <label htmlFor="name" className="form-label">Name:</label>
              <input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-control text-center"
                required
              />
            </div>

            <div className="mb-3 text-center">
              <label htmlFor="email" className="form-label">Email:</label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className="form-control text-center"
                required
              />
            </div>

            <div className="mb-3 text-center">
              <label htmlFor="message" className="form-label">Message:</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                className="form-control text-center"
                required
              />
            </div>

            <div className="text-center">
              <button type="submit" className="btn btn-primary px-4">Send</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
