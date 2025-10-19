

import React from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import CheckoutForm from "./CheckoutForm";
import "./Price.css"; // import CSS file

const stripePromise = loadStripe("pk_test_51SJaT1Qq0jxu5wjoxpzUGqepQnfKNjNQm1EKsK5aEFbw7TCIPjmZDZ2j5yVtvSaG8VvFMjBE9UMqvzI5UYd1GpGx00cdBhl5VK");

function Price() {
  return (
    <div className="payment-page">
      <div className="payment-card">
        <h1>Upgrade to Premium</h1>
        <p>Unlock advanced features like custom banners, themes, content controls, and analytics dashboard.</p>
        <Elements stripe={stripePromise}>
          <CheckoutForm />
        </Elements>
      </div>
    </div>
  );
}

export default Price;
