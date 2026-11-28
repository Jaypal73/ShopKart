
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./profile.css";

function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch("http://localhost:5000/api/auth/profile", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.message);
        return data;
      })
      .then((data) => {
        setUser(data.user);
        setName(data.user.name);
      })
      .catch((error) => setMessage(error.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleUpdateProfile(e) {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/auth/profile",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ name })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Update failed");
      }

      setUser(data.user);
      setName(data.user.name);
      setEditing(false);
      setMessage("Profile updated successfully!");

    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p>Loading profile...</p>;
  if (!user) return <p>{message || "Unable to load profile."}</p>;

  return (
    <div className="profile-page">
      <div className="profile-card">

        <div className="profile-header">
          <div className="profile-avatar">
            {user.name.charAt(0).toUpperCase()}
          </div>

          <h2>{user.name}</h2>
          <p>{user.email}</p>
          <span className="account-badge">
            ShopKart Member
          </span>
        </div>

        <div className="profile-details">
          <h3>Account Information</h3>

          <div className="detail-row">
            <span>Full Name</span>
            <strong>{user.name}</strong>
          </div>

          <div className="detail-row">
            <span>Email Address</span>
            <strong>{user.email}</strong>
          </div>

          <div className="detail-row">
            <span>User ID</span>
            <strong>{user.id}</strong>
          </div>
        </div>

        {message && <p>{message}</p>}

        {editing ? (
          <form onSubmit={handleUpdateProfile}>
            <label>New Name</label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <button type="submit" disabled={saving}>
              {saving ? "Saving..." : "Save Changes"}
            </button>

            <button
              type="button"
              onClick={() => {
                setEditing(false);
                setName(user.name);
                setMessage("");
              }}
            >
              Cancel
            </button>
          </form>
        ) : (
          <button onClick={() => setEditing(true)}>
            Edit Profile
          </button>
        )}

        <button
          className="back-home-btn"
          onClick={() => navigate("/")}
        >
          Back to Home
        </button>

      </div>
    </div>
  );
}

export default Profile;

