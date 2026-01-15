import React from 'react';
import { Link } from 'react-router-dom';

const OrderConfirm = () => {
  return (
    <div className="container mt-5 text-center">
      <h2 className="text-success">🎉 Order Successfully Placed!</h2>
      <p className="mt-3">Thank you for your purchase.</p>
      <Link to="/" className="btn btn-primary mt-4">
        Back to Home
      </Link>
    </div>
  );
};

export default OrderConfirm;
