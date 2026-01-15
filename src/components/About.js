import React from 'react';
import about from '../Images/about.jpg';
function About() {
  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">About Us</h2>
      <img
                  src={about}
                  alt="About"
                  className="img-fluid"
                  style={{
                    width: '100%',
                    height: '400px',
                    objectFit: 'cover',
                    borderRadius: '10px'
                  }} />
      <p className="lead text-center">
        Welcome to our website! We are dedicated to providing the best service and experience for our users.
      </p>
      <div className="row mt-4">
        <div className="col-md-6">
          <h4>Our Mission</h4>
          <p>
            Our mission is to deliver high-quality products and services that bring value to our customers. We are constantly evolving and improving to meet the needs of our growing community.
          </p>
        </div>
        <div className="col-md-6">
          <h4>Our Team</h4>
          <p>
            We are a team of passionate developers, designers, and entrepreneurs. Our goal is to create a platform that makes your life easier and more productive.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
