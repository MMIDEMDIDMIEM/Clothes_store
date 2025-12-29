import { useStripe, useElements, PaymentElement } from "@stripe/react-stripe-js";

import {useState} from "react"

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState();

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements) {
      // Stripe.js hasn't yet loaded.
      return;
    }
    
    const handleError = (error) => {
      setLoading(false);
      setErrorMessage(error.message);
    };

    // Trigger form validation and wallet collection
    const { error: submitError } = await elements.submit();
    if (submitError) {
      handleError(submitError);
      return;
    }

    setLoading(true);

    // Create payment intent or confirm payment
    const res=await fetch('api/create-intent',{
        method:'POst',
        body:JSON.stringify({
            amount:10
        })
    })

    const clientSecret= await res.JSON()
    const { error: stripeError, paymentIntent } = await stripe.confirmPayment({
        clientSecret,
      elements,
      confirmParams: {
        // Make sure to change this to your actual return URL
        return_url: "http://localhost:3000",
      },
    });

    if (stripeError) {
      handleError(stripeError);
      return;
    }

    setLoading(false);
    // Optionally redirect or show success
    if (paymentIntent.status === "succeeded") {
      console.log("Payment succeeded!");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <PaymentElement />
      {errorMessage && <div className="text-red-500">{errorMessage}</div>}
      <button
        type="submit"
        disabled={!stripe || loading}
        className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded"
      >
        {loading ? "Processing..." : "Pay Now"}
      </button>
    </form>
  );
};

export default CheckoutForm;

