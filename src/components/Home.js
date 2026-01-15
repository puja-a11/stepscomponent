import React from 'react';
import Products from './Products'; 
const Home = () => {
  return (
    <div className='hero'>
      <div className="card bg-dark text-white border-0">
        <img src="assets/bg1.jpg" className="card-img-top" alt="Background" height="540px" />
        <div className='card-img-overlay d-flex-column justify-content-center'>
          <div className="container">
            <h5 className='card-title display-3 fw-bolder mb-0'>NEW SEASON</h5>
            <p className="card-text lead fs-2">Check Out All The Product</p>
          </div>
        </div>
      </div>
      <Products />
    </div>
  );
};

export default Home;
