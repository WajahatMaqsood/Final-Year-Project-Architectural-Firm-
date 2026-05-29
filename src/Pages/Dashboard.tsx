import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

interface Contact {
  ID: number;
  Name: string;
  Email: string;
  Message: string;
  CreatedAt: string;
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ✅ NEW: modal state
  const [showModal, setShowModal] = useState(false);

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/login");
  };

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      navigate("/login");
      return;
    }

    const fetchContacts = async () => {
      try {
        const res = await axios.get<Contact[]>(
          "http://localhost:5000/api/admin/contacts",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setContacts(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch contacts from database.");
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
  }, [navigate]);

  if (loading)
    return (
      <div className="container py-5">
        <p className="text-center fs-5">Loading contacts...</p>
      </div>
    );

  if (error)
    return (
      <div className="container py-5">
        <p className="text-danger text-center fs-5">{error}</p>
      </div>
    );

  return (
    <div className="container py-5 bg-white min-vh-100">
      <br />
      <h1 className="mb-4 fw-semibold text-dark">Contact Messages</h1>

      {contacts.length === 0 ? (
        <p>No contacts found.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-dark table-hover align-middle">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th style={{ maxWidth: "350px" }}>Message</th>
                <th>Date & Time</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((c) => {
                const dateObj = new Date(c.CreatedAt);

                return (
                  <tr key={c.ID}>
                    <td>{c.ID}</td>
                    <td>{c.Name}</td>
                    <td>{c.Email}</td>
                    <td style={{ wordBreak: "break-word" }}>{c.Message}</td>
                    <td>
                      {dateObj.toLocaleDateString("en-GB")}
                      <br />
                      <small className="text-muted">
                        {dateObj.toLocaleTimeString("en-GB", {
                          hour: "2-digit",
                          minute: "2-digit",
                          second: "2-digit",
                          hour12: true,
                        })}
                      </small>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* ✅ Logout Button */}
      <div className="d-flex justify-content-center mt-4">
        <button
          className="btn btn-dark px-4 py-2"
          onClick={() => setShowModal(true)}
        >
          Logout
        </button>
      </div>

      {/* ✅ Custom Modal */}
      {showModal && (
        <div className="custom-modal-overlay">
          <div className="custom-modal">
            <h5>Confirm Logout</h5>
            <p>Are you sure you want to log out?</p>

            <div className="d-flex justify-content-end gap-2 mt-3">
              <button
                className="btn btn-secondary"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
              <button
                className="btn btn-danger"
                onClick={() => {
                  handleLogout();
                  setShowModal(false);
                }}
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}