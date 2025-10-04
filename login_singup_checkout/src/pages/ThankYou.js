import React from "react";

export default function ThankYou() {
  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-5 shadow text-center" style={{ width: "500px" }}>
        <h2 className="mb-3">Thank You!</h2>
        <p>Your order has been placed successfully.</p>
        <p>We’ll contact you soon with delivery details.</p>
        <a href="/" className="btn btn-primary mt-3">Back to Home</a>
      </div>
    </div>
  );
}
