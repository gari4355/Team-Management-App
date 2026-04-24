import React, { useState } from 'react';
import axios from 'axios';
import './AddMember.css';

const API = 'http://localhost:5000/members';

const initialForm = {
  name: '', roll: '', year: '', degree: '', email: '', role: '',
  project: '', hobbies: '', certificate: '', internship: '', aboutYourAim: '',
};

export default function AddMember() {
  const [form, setForm]       = useState(initialForm);
  const [image, setImage]     = useState(null);
  const [preview, setPreview] = useState(null);
  const [status, setStatus]   = useState(null); // { type: 'success'|'error', msg }
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const validate = () => {
    const required = ['name', 'roll', 'year', 'degree', 'email', 'role'];
    for (const field of required) {
      if (!form[field].trim()) return `"${field}" is required.`;
    }
    if (!/\S+@\S+\.\S+/.test(form.email)) return 'Enter a valid email address.';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    if (err) { setStatus({ type: 'error', msg: err }); return; }

    setLoading(true);
    setStatus(null);

    const data = new FormData();
    Object.entries(form).forEach(([k, v]) => data.append(k, v));
    if (image) data.append('image', image);

    try {
      await axios.post(API, data, { headers: { 'Content-Type': 'multipart/form-data' } });
      setStatus({ type: 'success', msg: '✅ Member added successfully!' });
      setForm(initialForm);
      setImage(null);
      setPreview(null);
    } catch (error) {
      setStatus({ type: 'error', msg: error.response?.data?.error || 'Something went wrong.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-member">
      <h1 className="page-title">Add Team Member</h1>
      <p className="page-subtitle">Fill in the details below to register a new member.</p>

      {status && <div className={`alert alert-${status.type}`}>{status.msg}</div>}

      <form className="member-form" onSubmit={handleSubmit}>
        <div className="form-two-col">
          {/* Left column */}
          <div>
            <div className="form-group">
              <label>Full Name *</label>
              <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Dharani S" />
            </div>
            <div className="form-group">
              <label>Roll Number *</label>
              <input name="roll" value={form.roll} onChange={handleChange} placeholder="e.g. RA2111003010001" />
            </div>
            <div className="form-group">
              <label>Year *</label>
              <input name="year" value={form.year} onChange={handleChange} placeholder="e.g. 2024" />
            </div>
            <div className="form-group">
              <label>Degree *</label>
              <input name="degree" value={form.degree} onChange={handleChange} placeholder="e.g. B.Tech" />
            </div>
            <div className="form-group">
              <label>Email *</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />
            </div>
            <div className="form-group">
              <label>Role *</label>
              <input name="role" value={form.role} onChange={handleChange} placeholder="e.g. Frontend Developer" />
            </div>
          </div>

          {/* Right column */}
          <div>
            <div className="form-group">
              <label>About Project</label>
              <textarea name="project" value={form.project} onChange={handleChange} placeholder="Briefly describe your project..." />
            </div>
            <div className="form-group">
              <label>Hobbies (comma separated)</label>
              <input name="hobbies" value={form.hobbies} onChange={handleChange} placeholder="reading, gaming, music" />
            </div>
            <div className="form-group">
              <label>Certificate</label>
              <input name="certificate" value={form.certificate} onChange={handleChange} placeholder="e.g. Fullstack, AWS" />
            </div>
            <div className="form-group">
              <label>Internship</label>
              <input name="internship" value={form.internship} onChange={handleChange} placeholder="e.g. Cloud Computing at XYZ" />
            </div>
            <div className="form-group">
              <label>About Your Aim</label>
              <textarea name="aboutYourAim" value={form.aboutYourAim} onChange={handleChange} placeholder="What are your career goals?" />
            </div>

            {/* Image upload */}
            <div className="form-group">
              <label>Profile Photo</label>
              <div className="image-upload-box">
                {preview
                  ? <img src={preview} alt="preview" className="img-preview" />
                  : <div className="img-placeholder">📷 Click to upload</div>
                }
                <input type="file" accept="image/*" onChange={handleImage} className="file-input-overlay" />
              </div>
            </div>
          </div>
        </div>

        <button type="submit" className="btn btn-primary submit-btn" disabled={loading}>
          {loading ? 'Submitting…' : 'SUBMIT'}
        </button>
      </form>
    </div>
  );
}
