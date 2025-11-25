import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <div className='background'>
    <nav className='nav'>
      <h1 className='logo'>Fragrance Hub</h1>
      <div className='link'>
      <Link to="/home">Home</Link>
      <Link to="/hotdeals">Hot Deals</Link>
      <Link to="/login">Login</Link>
      </div>
          </nav>
      </div>
  );
}

export default Navbar;
