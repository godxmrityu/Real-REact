import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Sidebar from './Sidebar';
import '../auth.css';

function ProfilePage() {
  const { user, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');

  const handleUpdate = (e) => {
    e.preventDefault();
    alert('Profile updated successfully!');
    setIsEditing(false);
  };

  return (
    <div className="main-layout">
      <Sidebar />
      <div className="content-area">
        <div className="auth-page" style={{ minHeight: 'calc(100vh - 80px)' }}>
          <div className="auth-container" style={{ maxWidth: '560px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '24px' }}>
              <div style={{
                width: '72px',
                height: '72px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #5B3DF6, #8B5CF6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '32px',
                fontWeight: '700',
                color: '#fff'
              }}>
                {user?.name?.charAt(0) || 'U'}
              </div>
              <div>
                <h2 style={{ marginBottom: '0' }}>My Profile</h2>
                <p style={{ marginBottom: '0', color: '#64748B' }}>{user?.role || 'User'}</p>
              </div>
            </div>

            <div className="profile-info">
              <div className="form-group">
                <label>Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                ) : (
                  <p style={{ color: '#0F172A', fontSize: '16px', padding: '8px 0' }}>{user?.name || 'Not set'}</p>
                )}
              </div>

              <div className="form-group">
                <label>Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                ) : (
                  <p style={{ color: '#0F172A', fontSize: '16px', padding: '8px 0' }}>{user?.email || 'Not set'}</p>
                )}
              </div>

              <div className="form-group">
                <label>Role</label>
                <p style={{ color: '#0F172A', fontSize: '16px', padding: '8px 0' }}>
                  <span style={{
                    background: '#E0E7FF',
                    color: '#4F46E5',
                    padding: '4px 14px',
                    borderRadius: '20px',
                    fontSize: '13px',
                    fontWeight: '600'
                  }}>
                    {user?.role || 'User'}
                  </span>
                </p>
              </div>

              <div style={{ display: 'flex', gap: '12px', marginTop: '8px', flexWrap: 'wrap' }}>
                {isEditing ? (
                  <>
                    <button className="auth-btn" onClick={handleUpdate} style={{ flex: 1 }}>Save Changes</button>
                    <button className="auth-btn" onClick={() => setIsEditing(false)} style={{ flex: 1, background: '#F1F5F9', color: '#64748B' }}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button className="auth-btn" onClick={() => setIsEditing(true)} style={{ flex: 1 }}>Edit Profile</button>
                    <button className="auth-btn" onClick={logout} style={{ flex: 1, background: '#FEE2E2', color: '#DC2626' }}>Logout</button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;