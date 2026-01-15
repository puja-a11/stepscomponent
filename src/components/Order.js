import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { clearCart } from '../redux/action/clearCart';

const Order = () => {
  const cartItems = useSelector((state) => state.handleCart) || [];
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    name: '',
    street: '',
    city: '',
    zip: '',
  });

  const getItemTotal = (item) => (item.price * item.qty).toFixed(2);
  const getCartTotal = () =>
    cartItems.reduce((acc, item) => acc + item.price * item.qty, 0).toFixed(2);

  const handleInputChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = () => {
    if (!address.name || !address.street || !address.city || !address.zip) {
      alert('Please fill out the address before placing your order.');
      return;
    }

    dispatch(clearCart());
    navigate('/orderconfirm');
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Order Summary</h2>

      <div className="row">
        {/* LEFT: Cart Items */}
        <div className="col-md-7">
          {cartItems.length === 0 ? (
            <p>No items in your order.</p>
          ) : (
            <>
              {cartItems.map((item) => (
                <div key={item.id} className="card mb-3" style={{ maxWidth: '100%' }}>
                  <div className="row g-0">
                    <div className="col-md-4">
                      <img
                        src={item.image}
                        className="img-fluid rounded-start"
                        alt={item.title}
                      />
                    </div>
                    <div className="col-md-8">
                      <div className="card-body">
                        <h5 className="card-title">{item.title}</h5>
                        <p className="card-text">Price: ${item.price}</p>
                        <p className="card-text">Quantity: {item.qty}</p>
                        <p className="card-text fw-bold">
                          Subtotal: ${getItemTotal(item)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <div className="text-end mt-3">
                <h4>Total Amount: ${getCartTotal()}</h4>
              </div>
            </>
          )}
        </div>

        {/* RIGHT: Address Form */}
        <div className="col-md-5">
          <div className="card p-4">
            <h5 className="mb-3">Shipping Address</h5>
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                name="name"
                className="form-control"
                value={address.name}
                onChange={handleInputChange}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Street</label>
              <input
                type="text"
                name="street"
                className="form-control"
                value={address.street}
                onChange={handleInputChange}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">City</label>
              <input
                type="text"
                name="city"
                className="form-control"
                value={address.city}
                onChange={handleInputChange}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">ZIP Code</label>
              <input
                type="text"
                name="zip"
                className="form-control"
                value={address.zip}
                onChange={handleInputChange}
              />
            </div>

            <button
              className="btn btn-success mt-2 w-100"
              onClick={handlePlaceOrder}
              disabled={cartItems.length === 0}
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Order;
