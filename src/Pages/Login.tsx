import { useState } from "react";
import axios, { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";

interface LoginResponse {
  token: string;
}

export default function Login() {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post<LoginResponse>(
        "http://localhost:5000/api/admin/login",
        { username, password }
      );

      localStorage.setItem("adminToken", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const axiosErr = err as AxiosError<{ message: string }>;
        setError(
          axiosErr.response?.data.message || "Something went wrong. Try again."
        );
      } else {
        setError("Unexpected error occurred");
      }
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        height: "100vh",
        backgroundImage: "url('/Images/M.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >
      <div
        className="p-4 shadow-lg"
        style={{
          width: "380px",
          borderRadius: "12px",
          backdropFilter: "blur(10px)",
          background: "rgba(255,255,255,0.15)",
          border: "1px solid rgba(255,255,255,0.3)",
          color: "white"
        }}
      >
        <h3 className="text-center mb-2">Admin Login</h3>
        <p className="text-center mb-4">Architectural Firm Dashboard</p>

        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Username</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              style={{
                background: "rgba(255,255,255,0.85)"
              }}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                background: "rgba(255,255,255,0.85)"
              }}
            />
          </div>

          <button type="submit" className="btn btn-dark w-100">
            Sign In
          </button>
        </form>

        {error && (
          <p className="text-danger text-center mt-3">{error}</p>
        )}
      </div>
    </div>
  );
}
