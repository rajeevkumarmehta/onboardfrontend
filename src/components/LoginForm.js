import { React, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function LoginForm() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  const validate = () => {
    let errors = {};

    if (!form.email) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      errors.email = "Enter a valid email address";
    }

    if (!form.password) {
      errors.password = "Password is required";
    } else if (form.password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    }

    setErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
       const res = await axios.post('http://localhost:5000/api/login', form);
        
        localStorage.setItem("token", res.data.token);
        window.location.href = "/dashboard";  
        setErrors({});
    } catch (err) {
      setMessage(err.response?.data?.message || "Login failed");
    }

    
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-4">
          <div className="card shadow">
            <div className="card-body">
              <h4 className="text-center mb-3">Login</h4>
              {message && (
                <div className="alert alert-info">{message}</div>
              )}
              <form onSubmit={handleSubmit} noValidate>
                {/* Email */}
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    name="email"
                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                    value={form.email}
                    onChange={handleChange}
                  />
                  {errors.email && (
                    <div className="invalid-feedback">{errors.email}</div>
                  )}
                </div>
                {/* Password */}
                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    name="password"
                    className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                    value={form.password}
                    onChange={handleChange}
                  />
                  {errors.password && (
                    <div className="invalid-feedback">{errors.password}</div>
                  )}
                </div>
                <button className="btn btn-primary w-100">
                  Login
                </button>
              </form>
            </div>
            <p></p>
            <Link to="/registration" className='btn btn-default border w-100 bg-light rounded-0 text-decoration-none'>
              Create Account
            </Link>&nbsp;&nbsp;
            <Link to="/forgot-password" className='btn btn-default border w-100 bg-light rounded-0 text-decoration-none'>
              Forget Password
            </Link>
          </div>                    
        </div>
      </div>
    </div>
  );
}

export default LoginForm;
