import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Profile.css";

export default function Profile() {
  const { authAxios, logout } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    name: "",
    profilePic: null,
    profilePicUrl: "",
    deleteProfilePic: false,
  });
  const [saving, setSaving] = useState(false);

  const getErrorMessage = (error) => {
    if (error.response?.data) {
      if (typeof error.response.data === "string") return error.response.data;
      if (error.response.data.message) return error.response.data.message;
      return JSON.stringify(error.response.data);
    }
    return error.message || error.toString();
  };

  useEffect(() => {
    authAxios
      .get("/api/profile")
      .then((res) => {
        setProfile(res.data);
        setFormData({
          username: res.data.username || "",
          email: res.data.email || "",
          name: res.data.name || "",
          profilePic: null,
          profilePicUrl: res.data.profilePicUrl || "",
          deleteProfilePic: false,
        });
        setLoading(false);
      })
      .catch((err) => {
        toast.error("Failed to load profile: " + getErrorMessage(err));
        setLoading(false);
      });
  }, [authAxios]);

  useEffect(() => {
    return () => {
      if (formData.profilePicUrl) {
        URL.revokeObjectURL(formData.profilePicUrl);
      }
    };
  }, [formData.profilePicUrl]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((fd) => ({ ...fd, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (formData.profilePicUrl) {
        URL.revokeObjectURL(formData.profilePicUrl);
      }
      setFormData((fd) => ({
        ...fd,
        profilePic: file,
        profilePicUrl: URL.createObjectURL(file),
        deleteProfilePic: false,
      }));
    }
  };

  const handleDeletePicture = () => {
    if (formData.profilePicUrl) {
      URL.revokeObjectURL(formData.profilePicUrl);
    }
    setFormData((fd) => ({
      ...fd,
      profilePic: null,
      profilePicUrl: "",
      deleteProfilePic: true,
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const data = new FormData();
      data.append("email", formData.email);
      data.append("name", formData.name);
      data.append("deleteProfilePic", formData.deleteProfilePic);

      if (formData.profilePic) {
        data.append("profilePic", formData.profilePic);
      }

      // Critical: Do NOT set Content-Type header manually, let axios handle it
      await authAxios.put("/api/profile", data);

      toast.success("Profile updated successfully");
      setEditMode(false);
      setProfile((prev) => ({
        ...prev,
        email: formData.email,
        name: formData.name,
        profilePicUrl: formData.profilePicUrl,
      }));
      setFormData((fd) => ({ ...fd, deleteProfilePic: false }));
    } catch (error) {
      toast.error("Failed to update profile: " + getErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Loading profile...</p>;

  return (
    <div className="profile-container">
      <ToastContainer position="top-right" autoClose={3000} />
      <h2>My Profile</h2>

      {editMode ? (
        <>
          <label>
            Username
            <input name="username" value={formData.username} disabled />
          </label>

          <label>
            Email
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              type="email"
            />
          </label>

          <label>
            Full Name
            <input name="name" value={formData.name} onChange={handleChange} />
          </label>

          <label>
            Profile Picture
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              disabled={saving}
            />
          </label>

          {formData.profilePicUrl && (
            <>
              <img
                src={formData.profilePicUrl}
                alt="Profile preview"
                className="profile-pic-preview"
              />
              <button
                type="button"
                onClick={handleDeletePicture}
                disabled={saving}
                className="btn-delete-pic"
              >
                Delete Picture
              </button>
            </>
          )}

          <button onClick={handleSave} disabled={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </button>
          <button
            type="button"
            onClick={() => setEditMode(false)}
            disabled={saving}
            className="btn-cancel"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={logout}
            className="btn-logout"
            style={{ marginTop: "1.5rem" }}
          >
            Logout
          </button>
        </>
      ) : (
        <>
          {profile.profilePicUrl ? (
            <img
              src={profile.profilePicUrl}
              alt="Profile"
              className="profile-pic-display"
            />
          ) : (
            <div className="profile-pic-placeholder">No profile picture</div>
          )}

          <p>
            <strong>Username:</strong> {profile.username}
          </p>
          <p>
            <strong>Email:</strong> {profile.email}
          </p>
          <p>
            <strong>Full Name:</strong> {profile.name}
          </p>

          <button type="button" onClick={() => setEditMode(true)}>
            Edit Profile
          </button>

          <button
            type="button"
            onClick={logout}
            className="btn-logout"
            style={{ marginTop: "1rem" }}
          >
            Logout
          </button>
        </>
      )}
    </div>
  );
}
