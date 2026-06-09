import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateCustomer, getProfile } from "../../State/Customer/Action";

import { FiUser, FiMapPin, FiMail, FiCheckCircle, FiEdit2 } from "react-icons/fi";
import { MdOutlineBadge, MdLockOutline } from "react-icons/md";
import { RiShieldUserLine } from "react-icons/ri";

import "./Profile.css"; // Uses your established unified dashboard theme styling

const Profile = () => {
  const dispatch = useDispatch();
  
  // Pulling live account variables directly from your Redux Auth slice
  const { user, loading } = useSelector((state) => state.auth);

  // Unified form tracker mapping primitive fields and cascading model structures
  const [profileForm, setProfileForm] = useState({
    customer_name: "",
    email: "",
    house_no: "",
    colony: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [saveSuccess, setSaveSuccess] = useState(false);

  // Lifespan Synchronization Hook: Hydrates the layout fields the split-second the API fires back
  useEffect(() => {
    if (user) {
      setProfileForm({
        customer_name: user.customer_name || "",
        email: user.email || "",
        house_no: user.customer_address?.house_no || "",
        colony: user.customer_address?.colony || "",
        city: user.customer_address?.city || "",
        state: user.customer_address?.state || "",
        pincode: user.customer_address?.pincode || "",
      });
    }
  }, [user]);

  // Fallback anchor: If state drops out during deep-link navigation runs, fetch fresh data
  useEffect(() => {
    if (!user) {
      dispatch(getProfile());
    }
  }, [dispatch, user]);

  const handleInputChange = (field, value) => {
    setProfileForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSaveSuccess(false);

    // Formulate a structured payload contract that perfectly mirrors your Spring Boot relational schema
    const operationalPayload = {
      ...user, // Retains primary keys and unedited properties (like the hashed password) safely
      customer_name: profileForm.customer_name,
      email: profileForm.email,
      customer_address: {
        ...user?.customer_address, // Retains existing address_id if present to update instead of creating a duplicate
        house_no: profileForm.house_no,
        colony: profileForm.colony,
        city: profileForm.city,
        state: profileForm.state,
        pincode: profileForm.pincode,
      },
    };

    const customerUid = user?.customer_id || user?.id;

    if (customerUid) {
      const result = await dispatch(updateCustomer(customerUid, operationalPayload));
      if (result?.success || result) {
        setSaveSuccess(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setTimeout(() => setSaveSuccess(false), 4000);
      }
    }
  };

  return (
    <div className="profile-dossier-workspace">
      
      {/* BRAND INTERACTIVE HERO BANNER */}
      <div className="profile-hero-card">
        <div className="hero-avatar-circle">
          {profileForm.customer_name ? profileForm.customer_name.charAt(0).toUpperCase() : <RiShieldUserLine />}
        </div>
        <div className="hero-details-block">
          <h3>{profileForm.customer_name || "Nursery Customer"}</h3>
          <p><FiMail style={{ marginRight: "6px" }} /> {profileForm.email || "Awaiting credentials node..."}</p>
          <span className="profile-status-tag">Verified Profile Node</span>
        </div>
        
        {saveSuccess && (
          <div className="success-toast-pill" style={{ marginLeft: "auto", background: "#ffffff", color: "#1e5f1e" }}>
            <FiCheckCircle /> Profile Changes Saved Successfully!
          </div>
        )}
      </div>

      {/* DUAL CORE CONTROLLER FORM PANEL */}
      <form onSubmit={handleFormSubmit} className="profile-global-form-frame">
        <div className="profile-two-column-layout">
          
          {/* LEFT CONTAINER SECTION: PRIMARY PERSONAL PARAMETERS */}
          <div className="profile-info-panel-card">
            <h4 className="panel-sub-heading">
              <FiUser /> Account Personal Settings
            </h4>
            
            <div className="profile-embedded-form">
              <div className="form-field-group">
                <label>Full Structural Customer Name</label>
                <input
                  type="text"
                  value={profileForm.customer_name}
                  onChange={(e) => handleInputChange("customer_name", e.target.value)}
                  placeholder="Enter your first and last name"
                  required
                />
              </div>

              <div className="form-field-group">
                <label>Primary Communication Email (Username Node)</label>
                <input
                  type="email"
                  value={profileForm.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  placeholder="name@domain.com"
                  required
                />
              </div>

              <div className="form-field-group security-disabled-node" style={{ opacity: 0.65 }}>
                <label style={{ display: "flex", alignItems: "center", gap: "4px" }}><MdLockOutline /> Account Password Parameter</label>
                <input
                  type="password"
                  value="••••••••••••••••"
                  disabled
                  style={{ cursor: "not-allowed", backgroundColor: "#f0f4f0" }}
                />
                <small style={{ fontSize: "11px", color: "#666", marginTop: "4px" }}>
                  * Password parameters use secure multi-tier cryptographic hashing. Modify via authorization gateway logs if required.
                </small>
              </div>
            </div>
          </div>

          {/* RIGHT CONTAINER SECTION: RE-DEFINED PHYSICAL SHIPPING REGISTRY */}
          <div className="profile-info-panel-card">
            <h4 className="panel-sub-heading">
              <FiMapPin /> Delivery Location Coordinates
            </h4>

            <div className="profile-embedded-form">
              <div className="form-split-row">
                <div className="form-field-group">
                  <label>House / Unit / Suite Number</label>
                  <input
                    type="text"
                    value={profileForm.house_no}
                    onChange={(e) => handleInputChange("house_no", e.target.value)}
                    placeholder="e.g., House No. 12-B"
                    required
                  />
                </div>
                <div className="form-field-group">
                  <label>Colony / Landmark / Avenue</label>
                  <input
                    type="text"
                    value={profileForm.colony}
                    onChange={(e) => handleInputChange("colony", e.target.value)}
                    placeholder="e.g., Near Rose Garden, Saket"
                    required
                  />
                </div>
              </div>

              <div className="form-three-column-row">
                <div className="form-field-group">
                  <label>City</label>
                  <input
                    type="text"
                    value={profileForm.city}
                    onChange={(e) => handleInputChange("city", e.target.value)}
                    placeholder="City"
                    required
                  />
                </div>
                <div className="form-field-group">
                  <label>State</label>
                  <input
                    type="text"
                    value={profileForm.state}
                    onChange={(e) => handleInputChange("state", e.target.value)}
                    placeholder="State"
                    required
                  />
                </div>
                <div className="form-field-group">
                  <label>Postal Code / Pincode</label>
                  <input
                    type="text"
                    value={profileForm.pincode}
                    onChange={(e) => handleInputChange("pincode", e.target.value)}
                    placeholder="6 Digits"
                    required
                  />
                </div>
              </div>
              
              {/* OPERATIONAL META MATRIX DETAILS */}
              <div style={{ marginTop: "12px", padding: "12px", border: "1px dashed #c7e6c3", borderRadius: "8px", backgroundColor: "#f9fdf9" }}>
                <span className="meta-label" style={{ display: "block", marginBottom: "4px" }}>System Verification Audit Logs</span>
                <span style={{ fontSize: "13px", color: "#555" }}>
                  Record ID: <strong>#{user?.customer_id || user?.id || "Unsaved Class"}</strong> | Node Target: <strong>{user?.email || "Unknown"}</strong>
                </span>
              </div>

            </div>
          </div>

        </div>

        {/* UNIFIED PERSISTENCE SUBMIT CONTROL ACTIONS TRACK */}
        <div className="form-actions-sticky-bar" style={{ display: "flex", justifyContent: "flex-end", marginTop: "24px" }}>
          <button 
            type="submit" 
            className="btn-profile-save" 
            disabled={loading}
            style={{ width: "260px", padding: "14px 24px", fontSize: "15px", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}
          >
            <FiEdit2 /> {loading ? "Saving Master Configurations..." : "Commit Profile Changes"}
          </button>
        </div>
      </form>

    </div>
  );
};

export default Profile;