const { body } = require('express-validator');

exports.subscriptionValidator = [
  body('planName')
    .trim()
    .not()
    .isEmpty()
    .withMessage('Plan name is required')
    .isIn(['Weekly Basics Box', 'Family Box', 'Organic Premium Box', 'Custom Box'])
    .withMessage('Invalid plan name'),
  body('items')
    .isArray()
    .withMessage('Items must be an array')
    .not()
    .isEmpty()
    .withMessage('Subscription must contain at least one item'),
  body('items.*.product')
    .isMongoId()
    .withMessage('Invalid product ID'),
  body('items.*.quantity')
    .isInt({ min: 1 })
    .withMessage('Quantity must be at least 1'),
  body('frequency')
    .trim()
    .not()
    .isEmpty()
    .withMessage('Frequency is required')
    .isIn(['weekly', 'bi-weekly', 'monthly'])
    .withMessage('Invalid frequency'),
  body('nextDeliveryDate')
    .isISO8601()
    .withMessage('Invalid delivery date')
    .custom((value) => {
      const date = new Date(value);
      const now = new Date();
      if (date < now) {
        throw new Error('Next delivery date must be in the future');
      }
      return true;
    }),
  body('deliveryAddress')
    .not()
    .isEmpty()
    .withMessage('Delivery address is required'),
  body('deliveryAddress.street')
    .trim()
    .not()
    .isEmpty()
    .withMessage('Street is required'),
  body('deliveryAddress.city')
    .trim()
    .not()
    .isEmpty()
    .withMessage('City is required'),
  body('deliveryAddress.state')
    .trim()
    .not()
    .isEmpty()
    .withMessage('State is required'),
  body('deliveryAddress.zipCode')
    .trim()
    .not()
    .isEmpty()
    .withMessage('Zip code is required')
    .matches(/^[0-9]{5}(-[0-9]{4})?$/)
    .withMessage('Please provide a valid zip code'),
  body('deliverySlot.time')
    .trim()
    .not()
    .isEmpty()
    .withMessage('Delivery time slot is required')
    .isIn(['8 AM - 10 AM', '10 AM - 12 PM', '2 PM - 4 PM', '4 PM - 6 PM'])
    .withMessage('Invalid delivery time slot')
];