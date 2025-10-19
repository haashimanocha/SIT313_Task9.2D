const stripe = require("stripe")("sk_test_51SJaT1Qq0jxu5wjoFFTSvFyK5KRMw7OPDGa0FDOZ0ow4AG0W2kHOdxcix7kOOa6E3ynlz2oYdSv2szNwK1OkWKZ700bBp8tkBW");

exports.handler = async (event) => {
  const { amount } = JSON.parse(event.body);

  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: "usd",
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ clientSecret: paymentIntent.client_secret }),
    };
  } catch (error) {
    return { statusCode: 500, body: JSON.stringify({ error: error.message }) };
  }
};
