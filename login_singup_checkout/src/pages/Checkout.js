import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [address2, setAddress2] = useState("");
  const [country, setCountry] = useState("");
  const [state, setState] = useState("");
  const [zip, setZip] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [exp, setExp] = useState("");
  const [cvv, setCvv] = useState("");

  const navigate = useNavigate();

  const handleCheckout = (e) => {
    e.preventDefault();
    const order = {
      firstName,
      lastName,
      email,
      address,
      address2,
      country,
      state,
      zip,
      payment: {
        cardName,
        cardNumber,
        exp,
        cvv,
      },
      total: 253,
    };
    localStorage.setItem("order", JSON.stringify(order));
    navigate("/thankyou");
  };

  return (
    <div className="container my-5">
      <div className="row g-5">
        <div className="col-md-7 col-lg-8">
          <h4 className="mb-3">Billing address</h4>
          <form onSubmit={handleCheckout}>
            <div className="row g-3">
              <div className="col-sm-6">
                <label className="form-label">First name</label>
                <input
                  type="text"
                  className="form-control"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </div>

              <div className="col-sm-6">
                <label className="form-label">Last name</label>
                <input
                  type="text"
                  className="form-control"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>

              <div className="col-12">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="col-12">
                <label className="form-label">Address</label>
                <input
                  type="text"
                  className="form-control"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>

              <div className="col-12">
                <label className="form-label">Address 2 (Optional)</label>
                <input
                  type="text"
                  className="form-control"
                  value={address2}
                  onChange={(e) => setAddress2(e.target.value)}
                />
              </div>
            </div>

            <hr className="my-4" />
            <h4 className="mb-3 ">Payment</h4>
            <div className="row gy-3">
              <div className="col-md-6">
                <label className="form-label">Name on card</label>
                <input
                  type="text"
                  className="form-control"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Card number</label>
                <input
                  type="text"
                  className="form-control"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  required
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">Expiration</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="MM/YY"
                  value={exp}
                  onChange={(e) => setExp(e.target.value)}
                  required
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">CVV</label>
                <input
                  type="text"
                  className="form-control"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value)}
                  required
                />
              </div>
            </div>
            <hr className="my-4" />
            
            <button className="w-100 btn btn-dark btn-lg" type="submit">
              Continue to checkout
            </button>
          </form>
        </div>

    <div className="col-md-5 col-lg-4 order-md-last">
      <h4 className="d-flex justify-content-between align-items-center mb-3 text-black">
        <span className="fw-bold">Order Summary</span>
      </h4>
      <ul className="list-group mb-3">
        <li className="list-group-item d-flex justify-content-between">
          <span>Products (10)</span>
          <strong>$223</strong>
        </li>
        <li className="list-group-item d-flex justify-content-between">
          <span>Shipping</span>
          <strong>$30</strong>
        </li>
        <li className="list-group-item d-flex justify-content-between">
          <span className="fw-bold">Total amount</span>
          <strong className="fw-bold">$253</strong>
        </li>
      </ul>
    </div>

      </div>
    </div>
  );
}
