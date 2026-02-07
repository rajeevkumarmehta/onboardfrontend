import React, { useState } from 'react';
import axios from "axios";
import Header from "../components/Header";

const initialForm = { firstName: '', lastName: '', email: '', mobile: '' };

const OnboardForm = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState(1);
  const [studid, setStudid] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const validate = (values) => {
    const newErrors = {};

    // first Name
    if (!values.firstName.trim()) {
      newErrors.firstName = 'First Name is required.';
    } else if (values.firstName.trim().length < 2) {
      newErrors.firstName = 'First Name must be at least 2 characters.';
    }

    // Last Name
    if (!values.lastName.trim()) {
      newErrors.lastName = 'Last Name is required.';
    } else if (values.lastName.trim().length < 2) {
      newErrors.lastName = 'Last Name must be at least 2 characters.';
    }

    // Email
    if (!values.email.trim()) {
      newErrors.email = 'Email is required.';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(values.email.trim())) {
        newErrors.email = 'Please enter a valid email address.';
      }
    }

    // mobile
    if (!values.mobile) {
      newErrors.mobile = 'Mobile is required.';
    } else if (values.mobile.length < 10) {
      newErrors.mobile = 'Please enter valid mobile number.';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  //search student
  const checkUser = async () => {
  try {
    const res = await axios.post("http://localhost:5000/api/check", {
      email: form.email,
      mobile: form.mobile,
    });

    if (res.data.status !== 'Success') {
      setStep(2);
      return;
    }

    setStudid(res.data.user.id);
    setForm(prev => ({
      ...prev,
      firstName: res.data.user.fname,
      lastName: res.data.user.lname,
      email: res.data.user.email,
      mobile: res.data.user.mobile,
    }));

    setStep(2);
  } catch (err) {
    alert("Unable to check student. Please try again.");
    console.error(err);
  }
};


  //form submit
  const submitForm = async (e) => {
    e.preventDefault();

    //setApiError('');
    //setSuccessMsg('');

    const validationErrors = validate(form);
    console.log(validationErrors);
    setErrors(validationErrors);
    
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      const response = await axios.post('http://localhost:5000/api/submit', form);
      //console.log(form);

      // Use server message if available
      setSuccessMsg(response?.data?.message || 'Onboarding completed.');
      setForm(initialForm);
      setErrors({});
    } catch (error) {
      // Prefer server-provided message, fallback to generic
      const msg =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        'Registration failed. Please try again.';
      //setApiError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <>
      <Header />
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-6">
            {/* STEP 1 */}
            {step === 1 && (
              <div className="card shadow">
                <div className="card-body">
                  <h4 className="card-title mb-4 text-center">
                    Start Onboarding
                  </h4>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="Enter email"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Mobile</label>
                    <input
                      type="text"
                      name="mobile"
                      className="form-control"
                      placeholder="Enter mobile number"
                      value={form.mobile}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="d-grid">
                    <button
                      className="btn btn-primary"
                      onClick={checkUser}
                    >
                      Onboard with us
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2 */}
            {step === 2 && (
            <form onSubmit={submitForm} noValidate>    
              <div className="card shadow">
                <div className="card-body">
                  <h4 className="card-title mb-4 text-center">
                    Onboard Form
                  </h4>
                  <div className="row">
                    {successMsg && (
                      <div className="alert alert-success mt-3">
                        {successMsg}
                      </div>
                    )}
                    
                   {studid && (
                    <div className="col-md-12 mb-3">
                      <label className="form-label">Student Id:&nbsp;&nbsp;</label>
                      {studid}                       
                    </div>
                   )} 
                                    
                    <div className="col-md-6 mb-3">
                      <label className="form-label">First Name</label>
                      <input
                        type="text"
                        name="firstName"
                        className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                        placeholder="First Name"
                        value={form.firstName}
                        onChange={handleChange}
                      />
                      {errors.firstName && <div className="invalid-feedback">{errors.firstName}</div>}
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Last Name</label>
                      <input
                        type="text"
                        name="lastName"
                        className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                        placeholder="Last Name"
                        value={form.lastName}
                        onChange={handleChange}
                      />
                      {errors.lastName && <div className="invalid-feedback">{errors.lastName}</div>}
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                      value={form.email}                      
                    />
                    {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                  </div>
                  <div className="mb-4">
                    <label className="form-label">Mobile</label>
                    <input
                      type="text"
                      className={`form-control ${errors.mobile ? 'is-invalid' : ''}`}
                      value={form.mobile}                      
                    />
                    {errors.mobile && <div className="invalid-feedback">{errors.mobile}</div>}
                  </div>
                  <div className="d-grid">
                  {/*
                    <button
                      className="btn btn-success"
                      onClick={submitForm}
                    >
                      Submit
                    </button>
                     */} 
                    <button
                      type="submit"
                      className="btn btn-success btn-primary w-100"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Onboarding...' : 'Onboard'}
                    </button>
                    <div>&nbsp;</div>
                    <button className="btn btn-secondary" onClick={()=>setStep(1)}>Back</button>
                     
                  </div>
                </div>
              </div>
              </form> 
            )}

          </div>
        </div>
      </div>
    </>
  );
};

export default OnboardForm;
