import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import './MemberDetails.css';

const API      = 'http://localhost:5000/members';
const IMG_BASE = 'http://localhost:5000/uploads/';

function Detail({ label, value }) {
  if (!value) return null;
  return (
    <div className="detail-row">
      <span className="detail-label">{label}</span>
      <span className="detail-value">{value}</span>
    </div>
  );
}

function HobbiesTags({ value }) {
  if (!value) return null;
  const tags = value.split(',').map((h) => h.trim()).filter(Boolean);
  return (
    <div className="detail-row">
      <span className="detail-label">Hobbies</span>
      <div className="tags">
        {tags.map((t, i) => <span key={i} className="tag">{t}</span>)}
      </div>
    </div>
  );
}

export default function MemberDetails() {
  const { id } = useParams();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    axios.get(`${API}/${id}`)
      .then((res) => { setMember(res.data); setLoading(false); })
      .catch(() => { setError('Member not found.'); setLoading(false); });
  }, [id]);

  if (loading) return <div className="spinner-wrapper"><div className="spinner" /></div>;
  if (error)   return <div className="alert alert-error">{error}</div>;

  return (
    <div className="member-details">
      <Link to="/view" className="back-link">← Back to Team</Link>

      <div className="details-card">
        {/* Cover + Photo */}
        <div className="details-hero">
          <div className="details-cover" />
          <div className="details-avatar-wrap">
            {member.image
              ? <img src={IMG_BASE + member.image} alt={member.name} className="details-avatar" />
              : <div className="details-avatar-placeholder">{member.name[0]?.toUpperCase()}</div>
            }
          </div>
        </div>

        {/* Name & role */}
        <div className="details-header">
          <h1 className="details-name">{member.name}</h1>
          <span className="member-role">{member.role}</span>
          <p className="details-degree">{member.degree} · {member.year}</p>
        </div>

        {/* Info rows */}
        <div className="details-body">
          <Detail label="Roll Number" value={member.roll} />
          <Detail label="Email"       value={member.email} />
          <Detail label="Project"     value={member.project} />
          <Detail label="Certificate" value={member.certificate} />
          <Detail label="Internship"  value={member.internship} />
          <Detail label="About Your Aim" value={member.aboutYourAim} />
          <HobbiesTags value={member.hobbies} />
        </div>
      </div>
    </div>
  );
}
