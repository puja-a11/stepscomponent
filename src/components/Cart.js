import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addCart, delCart } from '../redux/action';
import { useNavigate } from 'react-router-dom'; // import useNavigate

const Cart = () => {
  const cartItems = useSelector((state) => state.handleCart) || [];
  const dispatch = useDispatch();
  const navigate = useNavigate(); // initialize navigate

  const handleIncrease = (item) => {
    dispatch(addCart(item));
  };

  const handleDecrease = (item) => {
    dispatch(delCart(item));
  };

  const getItemTotal = (item) => (item.price * item.qty).toFixed(2);
  const getCartTotal = () =>
    cartItems.reduce((acc, item) => acc + item.price * item.qty, 0).toFixed(2);

  const handleCheckout = () => {
    navigate('/order'); 
  };

  return (
    <div className="container mt-4">
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div key={item.id} className="card mb-3" style={{ maxWidth: '540px' }}>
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
                    <div className="d-flex align-items-center mb-2">
                      <button
                        className="btn btn-outline-secondary btn-sm me-2"
                        onClick={() => handleDecrease(item)}
                      >
                        -
                      </button>
                      <span>{item.qty}</span>
                      <button
                        className="btn btn-outline-secondary btn-sm ms-2"
                        onClick={() => handleIncrease(item)}
                      >
                        + 
                      </button>
                    </div>
                    <p className="card-text fw-bold">
                      Total: ${getItemTotal(item)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div className="text-end mt-3">
            <h4>Grand Total: ${getCartTotal()}</h4>
           
            <button
              type="button"
              className="btn btn-outline-dark w-100"
              onClick={handleCheckout}
            >
              Checkout
            </button>
            
          </div>
          
        </>
      )}
    </div>
  );
};

export default Cart;
