const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

/**
 * Create a payment intent for an order
 * @param {number} amount - Amount in cents
 * @param {string} currency - Currency code (e.g., 'usd')
 * @returns {Promise<Stripe.PaymentIntent>}
 */
exports.createPaymentIntent = async (amount, currency = 'usd') => {
  return await stripe.paymentIntents.create({
    amount: Math.round(amount * 100), // Convert to cents
    currency
  });
};

/**
 * Create a Stripe subscription
 * @param {string} customerId - Stripe customer ID
 * @param {number} amount - Amount in cents
 * @param {string} interval - Billing interval (week, month)
 * @returns {Promise<Stripe.Subscription>}
 */
exports.createSubscription = async (customerId, amount, interval) => {
  // First, create a product for this subscription
  const product = await stripe.products.create({
    name: `FreshProduce Subscription - ${interval}ly`
  });

  // Create a price for the product
  const price = await stripe.prices.create({
    product: product.id,
    unit_amount: Math.round(amount * 100),
    currency: 'usd',
    recurring: {
      interval: interval === 'bi-weekly' ? 'week' : interval,
      interval_count: interval === 'bi-weekly' ? 2 : 1
    }
  });

  // Create the subscription
  return await stripe.subscriptions.create({
    customer: customerId,
    items: [{ price: price.id }],
    payment_behavior: 'default_incomplete',
    expand: ['latest_invoice.payment_intent']
  });
};

/**
 * Create or retrieve a Stripe customer
 * @param {string} email - Customer's email
 * @param {string} name - Customer's name
 * @returns {Promise<Stripe.Customer>}
 */
exports.createCustomer = async (email, name) => {
  // First check if customer exists
  const customers = await stripe.customers.list({ email });
  
  if (customers.data.length > 0) {
    return customers.data[0];
  }

  // Create new customer if not found
  return await stripe.customers.create({
    email,
    name
  });
};

/**
 * Add a payment method to a customer
 * @param {string} customerId - Stripe customer ID
 * @param {string} paymentMethodId - Stripe payment method ID
 * @returns {Promise<Stripe.PaymentMethod>}
 */
exports.addPaymentMethod = async (customerId, paymentMethodId) => {
  const paymentMethod = await stripe.paymentMethods.attach(paymentMethodId, {
    customer: customerId
  });

  // Set as default payment method
  await stripe.customers.update(customerId, {
    invoice_settings: {
      default_payment_method: paymentMethodId
    }
  });

  return paymentMethod;
};

/**
 * Cancel a subscription
 * @param {string} subscriptionId - Stripe subscription ID
 * @returns {Promise<Stripe.Subscription>}
 */
exports.cancelSubscription = async (subscriptionId) => {
  return await stripe.subscriptions.del(subscriptionId);
};