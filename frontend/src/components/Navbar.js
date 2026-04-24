import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">TEAM APP</Link>
      <div className="nav-links">
        <Link to="/"     className={`nav-link ${pathname === '/'     ? 'active' : ''}`}>Home</Link>
        <Link to="/add"  className={`nav-link ${pathname === '/add'  ? 'active' : ''}`}>Add Member</Link>
        <Link to="/view" className={`nav-link ${pathname === '/view' ? 'active' : ''}`}>View Members</Link>
      </div>
    </nav>
  );
}
