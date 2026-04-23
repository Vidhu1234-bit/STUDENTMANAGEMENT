import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    try {
      const res = await axios.post(
        "https://studentmanagement-backend-146i.onrender.com/login",
        {
          email: email.trim().toLowerCase(),
          password
        }
      );

      localStorage.setItem("token", res.data.token);

      alert("Login Success");
      navigate("/dashboard");

    } catch (err) {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="container">
      <h1>Student Management Login</h1>

      <div className="form">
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

        <button onClick={login}>Login</button>
      </div>

      <p style={{ textAlign: "center" }}>
        <Link to="/">Go to Register</Link>
      </p>
    </div>
  );
}

export default Login;