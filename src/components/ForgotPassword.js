import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    const res = await axios.post(
      "http://localhost:5000/api/forgot-password",
      { email }
    );
    setMsg(res.data.message);
  };

  return (
    <div className="container mt-5 col-md-4">
      <Link to="/" className="btn btn-outline-secondary btn-sm">
        Home
      </Link>
      <h4>Forgot Password</h4>
      {msg && <div className="alert alert-info">{msg}</div>}
      <form onSubmit={submit}>
        <input
          className="form-control mb-3"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button className="btn btn-primary w-100">Send Reset Link</button>
      </form>
    </div>
  );
}

export default ForgotPassword;
