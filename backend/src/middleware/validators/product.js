const { body } = require('express-validator');

exports.productValidator = [
  body('name')
    .trim()
    .not()
    .isEmpty()
    .withMessage('Product name is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Product name must be between 2 and 100 characters'),
  body('description')
    .trim()
    .not()
    .isEmpty()
    .withMessage('Description is required')
    .isLength({ min: 10, max: 1000 })
    .withMessage('Description must be between 10 and 1000 characters'),
  body('price')
    .isNumeric()
    .withMessage('Price must be a number')
    .isFloat({ min: 0 })
    .withMessage('Price cannot be negative'),
  body('stock')
    .isInt({ min: 0 })
    .withMessage('Stock must be a non-negative integer'),
  body('unit')
    .trim()
    .not()
    .isEmpty()
    .withMessage('Unit is required')
    .isIn(['lb', 'kg', 'bunch', 'piece', 'dozen'])
    .withMessage('Invalid unit type'),
  body('category')
    .trim()
    .not()
    .isEmpty()
    .withMessage('Category is required')
    .isIn([
      'Leafy Green',
      'Root Vegetable',
      'Cruciferous',
      'Allium',
      'Nightshade',
      'Gourd',
      'Legume',
      'Other'
    ])
    .withMessage('Invalid category'),
  body('images')
    .isArray()
    .withMessage('Images must be an array')
    .not()
    .isEmpty()
    .withMessage('At least one image is required')
];