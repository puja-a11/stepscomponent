import React, { useState, useEffect } from 'react';
import Skeleton from "react-loading-skeleton";
import { NavLink } from 'react-router-dom';
import "react-loading-skeleton/dist/skeleton.css";

const Products = () => {
  const [data, setData] = useState([]);     
  const [filter, setFilter] = useState([]); 
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let componentMounted = true;

    const getProducts = async () => {
      setLoading(true);
      try {
        const response = await fetch('https://fakestoreapi.com/products');
        const products = await response.json();
        if (componentMounted) {
          setData(products);
          setFilter(products); 
          setLoading(false);
        }
      } catch (error) {
        console.error('Failed to fetch products:', error);
      }
    };

    getProducts();

    return () => {
      componentMounted = false;
    };
  }, []);

  const filterProduct = (category) => {
    const updatedList = data.filter((item) => item.category === category);
    setFilter(updatedList);
  };

  const Loading = () => (
    <>
      {[...Array(4)].map((_, index) => (
        <div className="col-md-3" key={index}>
          <Skeleton height={350} />
        </div>
      ))}
    </>
  );

  const ShowProduct = () => (
    <>
      <div className="buttons mb-3">
        <button className="btn btn-outline-dark me-2" onClick={() => setFilter(data)}>ALL PRODUCTS</button>
        <button className="btn btn-outline-dark me-2" onClick={() => filterProduct("women's clothing")}>WOMEN'S PRODUCTS</button>
        <button className="btn btn-outline-dark me-2" onClick={() => filterProduct("men's clothing")}>MEN'S PRODUCTS</button>
        <button className="btn btn-outline-dark me-2" onClick={() => filterProduct("jewelery")}>JEWELRY</button>
        <button className="btn btn-outline-dark me-2" onClick={() => filterProduct("electronics")}>ELECTRONICS</button>
      </div>
      <div className="row">
        {filter.map((product) => (
          <div className="col-md-3 mb-4" key={product.id}>
            <div className="card h-100 text-center p-4">
              <img
                src={product.image}
                className="card-img-top"
                alt={product.title}
                height="250px"
              />
              <div className="card-body gap-3 mt-3">
                <h5 className="card-title">{product.title.substring(0, 12)}...</h5>
                <p className="card-text">${product.price}</p>
              
              

    <NavLink to={`/products/${product.id}`} className="btn btn-outline-dark ">
        Buy Now
    </NavLink>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );

  return (
    <div>
      <div className="container my-5 py-5">
        <div className="row">
          <div className="col-12 mb-5">
            <h1 className="display-6 fw-bolder text-center">Latest Products</h1>
            <hr />
          </div>
        </div>
        <div className="row justify-content-center">
          {loading ? <Loading /> : <ShowProduct />}
        </div>
      </div>
    </div>
  );
};

export default Products;
