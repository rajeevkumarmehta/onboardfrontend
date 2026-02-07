import React, { useState } from 'react';
import { Link } from "react-router-dom";
import axios from 'axios';

const initialForm = { txtfname: '', txtlname: '', txtemail: '', txtpassword: '' };

function RegisterForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (values) => {
    const newErrors = {};

    // first Name
    if (!values.txtfname.trim()) {
      newErrors.txtfname = 'First Name is required.';
    } else if (values.txtfname.trim().length < 2) {
      newErrors.txtfname = 'First Name must be at least 2 characters.';
    }

    // Last Name
    if (!values.txtlname.trim()) {
      newErrors.txtlname = 'Last Name is required.';
    } else if (values.txtlname.trim().length < 2) {
      newErrors.txtlname = 'Last Name must be at least 2 characters.';
    }

    // Email
    if (!values.txtemail.trim()) {
      newErrors.txtemail = 'Email is required.';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(values.txtemail.trim())) {
        newErrors.txtemail = 'Please enter a valid email address.';
      }
    }

    // Password
    if (!values.txtpassword) {
      newErrors.txtpassword = 'Password is required.';
    } else if (values.txtpassword.length < 6) {
      newErrors.txtpassword = 'Password must be at least 6 characters.';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    
      const { name, value } = e.target;

      // clear api messages when user edits
      setApiError('');
      setSuccessMsg('');

      setForm((prev) => ({ ...prev, [name]: value }));

      // live field validation (optional but helpful)
      setErrors((prevErrs) => {
      const nextForm = { ...form, [name]: value };   

      const nextErrors = validate(nextForm);
      // Only update the changed field's error to avoid jumpy UI
      return { ...prevErrs, [name]: nextErrors[name] };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setApiError('');
    setSuccessMsg('');

    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      const response = await axios.post('http://localhost:5000/api/register', form);
      console.log(form);

      // Use server message if available
      setSuccessMsg(response?.data?.message || 'Registration successful.');
      setForm(initialForm);
      setErrors({});
    } catch (error) {
      // Prefer server-provided message, fallback to generic
      const msg =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        'Registration failed. Please try again.';
      setApiError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-6 col-lg-5">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <Link to="/" className="btn btn-outline-secondary btn-sm">
                Home
              </Link>
              <h3 className="mb-3">Register</h3>              
              {apiError && (
                <div className="alert alert-danger" role="alert">
                  {apiError}
                </div>
              )}
              {successMsg && (
                <div className="alert alert-success" role="alert">
                  {successMsg}
                </div>
              )}
              <form onSubmit={handleSubmit} noValidate>
                {/* Name */}
                <div className="mb-3">
                  <label className="form-label" htmlFor="txtfname">
                    First Name
                  </label>
                  <input
                    id="txtfname"
                    type="text"
                    name="txtfname"
                    className={`form-control ${errors.txtfname ? 'is-invalid' : ''}`}
                    placeholder="Enter First name"
                    value={form.txtfname}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  />
                  {errors.txtfname && <div className="invalid-feedback">{errors.txtfname}</div>}
                </div>
                <div className="mb-3">
                  <label className="form-label" htmlFor="txtlname">
                    Last Name
                  </label>
                  <input
                    id="txtlname"
                    type="text"
                    name="txtlname"
                    className={`form-control ${errors.txtlname ? 'is-invalid' : ''}`}
                    placeholder="Enter Last name"
                    value={form.txtlname}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  />
                  {errors.txtlname && <div className="invalid-feedback">{errors.txtlname}</div>}
                </div>
                {/* Email */}
                <div className="mb-3">
                  <label className="form-label" htmlFor="txtemail">
                    Email
                  </label>
                  <input
                    id="txtemail"
                    type="email"
                    name="txtemail"
                    className={`form-control ${errors.txtemail ? 'is-invalid' : ''}`}
                    placeholder="Enter your email"
                    value={form.txtemail}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  />
                  {errors.txtemail && <div className="invalid-feedback">{errors.txtemail}</div>}
                </div>
                {/* Password */}
                <div className="mb-3">
                  <label className="form-label" htmlFor="txtpassword">
                    Password
                  </label>
                  <input
                    id="txtpassword"
                    type="password"
                    name="txtpassword"
                    className={`form-control ${errors.txtpassword ? 'is-invalid' : ''}`}
                    placeholder="Enter a password"
                    value={form.txtpassword}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  />
                  {errors.txtpassword && (
                    <div className="invalid-feedback">{errors.txtpassword}</div>
                  )}
                  <div className="form-text">Minimum 6 characters.</div>
                </div>
                <button
                  type="submit"
                  className="btn btn-primary w-100"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Registering...' : 'Register'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RegisterForm;
