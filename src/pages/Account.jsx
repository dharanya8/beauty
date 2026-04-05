import { useState } from "react";
import { Link } from "react-router-dom";

export default function Account() {
  const [profileImage, setProfileImage] = useState(null);
  const [userData, setUserData] = useState({
    name: "Sarah Johnson",
    email: "sarah.johnson@example.com",
    phone: "+1 (555) 123-4567"
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(userData);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setProfileImage(ev.target.result);
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = () => {
    setUserData(editData);
    setIsEditing(false);
  };

  const addresses = [
    { id: 1, name: "Home", address: "123 Luxury Lane, Beverly Hills, CA 90210, USA", isDefault: true },
    { id: 2, name: "Work", address: "456 Business Avenue, Los Angeles, CA 90001, USA", isDefault: false }
  ];

  const paymentMethods = [
    { id: 1, type: "Visa", last4: "4242", expiry: "12/25", isDefault: true },
    { id: 2, type: "Mastercard", last4: "5555", expiry: "08/26", isDefault: false }
  ];

  return (
    <div className="account-page">
      <div className="page-header">
        <h1 className="page-title">My Account</h1>
        <p className="page-subtitle">Manage your profile and preferences</p>
      </div>

      <div className="account-container">
        {/* Profile Section */}
        <div className="account-section profile-section">
          <div className="section-header">
            <h2>Profile Information</h2>
            {!isEditing && (
              <button className="btn-edit" onClick={() => setIsEditing(true)}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M20 14.66V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5.34"/>
                  <polygon points="18 2 22 6 12 16 8 16 8 12 18 2"/>
                </svg>
                Edit Profile
              </button>
            )}
          </div>

          <div className="profile-content">
            <div className="profile-avatar-large">
              {profileImage ? (
                <img src={profileImage} alt="Profile" />
              ) : (
                <div className="avatar-placeholder">{userData.name.charAt(0)}</div>
              )}
              <label className="upload-label">
                Change Photo
                <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: "none" }} />
              </label>
            </div>

            {isEditing ? (
              <div className="profile-form">
                <div className="form-group">
                  <label>Full Name</label>
                  <input 
                    type="text" 
                    value={editData.name} 
                    onChange={(e) => setEditData({...editData, name: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input 
                    type="email" 
                    value={editData.email} 
                    onChange={(e) => setEditData({...editData, email: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input 
                    type="tel" 
                    value={editData.phone} 
                    onChange={(e) => setEditData({...editData, phone: e.target.value})}
                  />
                </div>
                <div className="form-actions">
                  <button className="btn-save" onClick={handleSaveProfile}>Save Changes</button>
                  <button className="btn-cancel" onClick={() => setIsEditing(false)}>Cancel</button>
                </div>
              </div>
            ) : (
              <div className="profile-info">
                <div className="info-row">
                  <span className="info-label">Name</span>
                  <span className="info-value">{userData.name}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Email</span>
                  <span className="info-value">{userData.email}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Phone</span>
                  <span className="info-value">{userData.phone}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Addresses Section */}
        <div className="account-section addresses-section">
          <div className="section-header">
            <h2>Saved Addresses</h2>
            <button className="btn-add">+ Add New Address</button>
          </div>
          <div className="addresses-grid">
            {addresses.map(addr => (
              <div key={addr.id} className="address-card">
                {addr.isDefault && <span className="default-badge">Default</span>}
                <h3>{addr.name}</h3>
                <p>{addr.address}</p>
                <div className="address-actions">
                  <button className="btn-edit-small">Edit</button>
                  <button className="btn-delete-small">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>

    
      </div>
    </div>
  );
}