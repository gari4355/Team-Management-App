import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
  return (
    <div className="home">
      {/* Hero */}
      <div className="hero">
        <div className="hero-badge">21CSS301T · Full Stack Development</div>
        <h1 className="hero-title">TEAM BLUE</h1>
        <p className="hero-subtitle">Welcome to the BLUE Team Management Portal.<br />Manage your team, track members, and stay organised.</p>

        <div className="hero-actions">
          <Link to="/add"  className="btn btn-primary hero-btn">
            <span>＋</span> Add Member
          </Link>
          <Link to="/view" className="btn btn-outline hero-btn">
            <span>◈</span> View Members
          </Link>
        </div>
      </div>

      {/* Feature cards */}
      <div className="feature-grid">
        <div className="feature-card">
          <div className="feature-icon">📋</div>
          <h3>Register Members</h3>
          <p>Add new team members with their details, role, and a profile photo.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🗂️</div>
          <h3>View The Team</h3>
          <p>Browse all registered members in a clean card layout with quick links.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🔍</div>
          <h3>Member Details</h3>
          <p>Click any member to see their full profile, projects, and achievements.</p>
        </div>
      </div>
    </div>
  );
}
