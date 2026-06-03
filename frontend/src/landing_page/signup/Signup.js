import React, { useState } from "react";

function Signup() {
  const [mobileNumber, setMobileNumber] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    // Simple 10-digit validation
    const phoneRegex = /^[0-9]{10}$/;
    if (!mobileNumber) {
      setError("Mobile number is required.");
      return;
    }
    if (!phoneRegex.test(mobileNumber)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    // Success: save user to localStorage and redirect to dashboard
    localStorage.setItem("userMobile", mobileNumber);
    window.location.href = process.env.REACT_APP_DASHBOARD_URL || "http://localhost:3001";
  };

  return (
    <div className="container mt-5">
      <div className="row p-5 mt-5">
        <div className="col-8 p-5">
          <img src="/media/images/signup.png" alt="Signup" style={{ width: "100%" }} />
        </div>
        <div className="col-4 p-5">
          <h1>Join 1.5+ crore investors</h1>
          <p className="text-muted">
            Online platform to invest in stocks, derivatives, mutual funds, and more
          </p>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <input
                type="text"
                className={`form-control ${error ? "is-invalid" : ""}`}
                placeholder="Mobile number"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
              />
              {error && <div className="invalid-feedback" style={{ display: "block" }}>{error}</div>}
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
              Continue
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Signup;
