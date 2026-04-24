import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './ViewMembers.css';

const API = 'http://localhost:5000/members';
const IMG_BASE = 'http://localhost:5000/uploads/';

export default function ViewMembers() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    axios.get(API)
      .then((res) => { setMembers(res.data); setLoading(false); })
      .catch(() => { setError('Could not fetch members. Is the backend running?'); setLoading(false); });
  }, []);

  if (loading) return <div className="spinner-wrapper"><div className="spinner" /></div>;
  if (error)   return <div className="alert alert-error">{error}</div>;

  return (
    <div>
      <h1 className="page-title">Meet Our Team</h1>
      <p className="page-subtitle">{members.length} member{members.length !== 1 ? 's' : ''} registered</p>

      {members.length === 0 ? (
        <div className="empty-state">
          <p>No members yet.</p>
          <Link to="/add" className="btn btn-primary" style={{ marginTop: '1rem' }}>Add First Member</Link>
        </div>
      ) : (
        <div className="members-grid">
          {members.map((m) => (
            <div className="card member-card" key={m._id}>
              <div className="member-img-wrap">
                {m.image
                  ? <img src={IMG_BASE + m.image} alt={m.name} className="member-img" />
                  : <div className="member-img-placeholder">{m.name[0]?.toUpperCase()}</div>
                }
              </div>
              <div className="member-info">
                <h3 className="member-name">{m.name}</h3>
                <span className="member-role">{m.role}</span>
                <p className="member-roll">Roll No: {m.roll}</p>
              </div>
              <div className="member-card-footer">
                <Link to={`/member/${m._id}`} className="btn btn-primary view-btn">View Details</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
