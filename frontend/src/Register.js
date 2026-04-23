import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const register = async () => {
    try {
      await axios.post(
        "https://studentmanagement-backend-146i.onrender.com/register",
        {
          name,
          email: email.trim().toLowerCase(),
          password
        }
      );

      alert("Registered Successfully");
      navigate("/login");

    } catch (err) {
      alert(err.response?.data?.msg || "Error");
    }
  };

  return (
    <div className="container">
      <h1>Student Management Register</h1>

      <div className="form">
        <input
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={register}>Register</button>
      </div>

      <p style={{ textAlign: "center" }}>
        <Link to="/login">Go to Login</Link>
      </p>
    </div>
  );
}

export default Register;