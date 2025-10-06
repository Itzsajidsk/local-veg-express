# FreshProduce API

A RESTful API for a vegetable home delivery service built with Node.js, Express, and MongoDB.

## Features

- User authentication and authorization
- Product management
- Order processing with Stripe integration
- Subscription management
- Farmer profiles
- Secure and rate-limited endpoints
- Input validation and sanitization
- Comprehensive error handling

## Prerequisites

- Node.js (v14 or higher)
- MongoDB
- Stripe account (for payment processing)

## Installation

1. Clone the repository:
\`\`\`bash
git clone https://github.com/yourusername/freshproduce-api.git
cd freshproduce-api
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Create a .env file in the root directory with the following variables:
\`\`\`
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/freshproduce
JWT_SECRET=your-jwt-secret-key
JWT_EXPIRES_IN=7d
STRIPE_SECRET_KEY=your-stripe-secret-key
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX=100
FRONTEND_URL=http://localhost:3000
\`\`\`

4. Start the server:
\`\`\`bash
# Development mode
npm run dev

# Production mode
npm start
\`\`\`

## API Documentation

### Authentication Endpoints

#### Register User
- **POST** \`/api/v1/auth/register\`
- Body: \`{ name, email, password }\`

#### Login User
- **POST** \`/api/v1/auth/login\`
- Body: \`{ email, password }\`

#### Get Current User
- **GET** \`/api/v1/auth/me\`
- Protected Route

### Product Endpoints

#### Get All Products
- **GET** \`/api/v1/products\`
- Query Parameters:
  - \`category\`: Filter by category
  - \`farmerId\`: Filter by farmer
  - \`isOrganic\`: Filter organic products
  - \`sort\`: Sort by field (e.g., price,-name)
  - \`page\`: Page number
  - \`limit\`: Items per page

#### Get Single Product
- **GET** \`/api/v1/products/:id\`

### Order Endpoints

#### Create Order
- **POST** \`/api/v1/orders\`
- Protected Route
- Body: \`{ items, deliveryAddress, deliverySlot }\`

#### Get User Orders
- **GET** \`/api/v1/orders\`
- Protected Route

#### Get Single Order
- **GET** \`/api/v1/orders/:id\`
- Protected Route

### Subscription Endpoints

#### Create Subscription
- **POST** \`/api/v1/subscriptions\`
- Protected Route
- Body: \`{ planName, items, frequency, deliveryAddress, deliverySlot }\`

#### Get User Subscriptions
- **GET** \`/api/v1/subscriptions\`
- Protected Route

#### Update Subscription
- **PUT** \`/api/v1/subscriptions/:id\`
- Protected Route

### Payment Endpoints

#### Create Payment Intent
- **POST** \`/api/v1/payments/create-payment-intent\`
- Protected Route
- Body: \`{ orderId }\`

#### Create Subscription Payment
- **POST** \`/api/v1/payments/create-subscription\`
- Protected Route
- Body: \`{ subscriptionId, paymentMethodId }\`

## Error Handling

The API uses a consistent error response format:

\`\`\`json
{
  "success": false,
  "error": {
    "message": "Error message here",
    "field": "Field name (for validation errors)"
  }
}
\`\`\`

## Security Features

- JWT authentication
- Request rate limiting
- Input validation and sanitization
- XSS protection
- Security headers with Helmet
- MongoDB query injection protection
- Parameter pollution prevention

## Contributing

1. Fork the repository
2. Create your feature branch: \`git checkout -b feature/my-feature\`
3. Commit your changes: \`git commit -m 'Add some feature'\`
4. Push to the branch: \`git push origin feature/my-feature\`
5. Submit a pull request

## License

This project is licensed under the MIT License.