import React from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Products from './components/Products';
import Product from './components/Product';
import Contact from './components/Contact';
import About from './components/About';
import Login from './components/Login';
import Signup from './components/Singup';
import Cart from './components/Cart'; 
import Order from './components/Order'; 
import Address from './components/Address'; 
import OrderConfirm from './components/OrderConfirm';
import { Route, Routes } from 'react-router-dom';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<Product />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/order" element={<Order />} />
        <Route path="/address" element={<Address />} />
        <Route path="/orderconfirm" element={<OrderConfirm />} />
      </Routes>
    </>
  );
}

export default App;
