import React from 'react';

const Contact = () => {
  return (
    <div className="container my-5 py-10">
  <form>
  <label htmlFor="exampleemail" className="form-label">Email</label>
    <input
      className="form-control"
      id="exampleInputEmail1"
      aria-describedby="emailHelp"
      type="email"
      autoComplete="username"
    />
  
      <div className="mb-3">
  <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
  <input
    type="password"
    className="form-control"
    id="exampleInputPassword1"
    autoComplete="current-password"
  />
</div>

        <div className="mb-3 form-check">
          <input type="checkbox" className="form-check-input" id="exampleCheck1" />
          <label className="form-check-label" htmlFor="exampleCheck1">Check me out</label>
        </div>
        
        <button type="submit" className="btn btn-primary">Submit</button>
      </form>
    </div>
  );
};

export default Contact;
