const { body } = require('express-validator');

exports.registerValidator = [
  body('name')
    .trim()
    .not()
    .isEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),
  body('email')
    .trim()
    .not()
    .isEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),
  body('password')
    .trim()
    .not()
    .isEmpty()
    .withMessage('Password is required')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long')
];

exports.loginValidator = [
  body('email')
    .trim()
    .not()
    .isEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),
  body('password')
    .trim()
    .not()
    .isEmpty()
    .withMessage('Password is required')
];

exports.addressValidator = [
  body('street')
    .trim()
    .not()
    .isEmpty()
    .withMessage('Street is required'),
  body('city')
    .trim()
    .not()
    .isEmpty()
    .withMessage('City is required'),
  body('state')
    .trim()
    .not()
    .isEmpty()
    .withMessage('State is required'),
  body('zipCode')
    .trim()
    .not()
    .isEmpty()
    .withMessage('Zip code is required')
    .matches(/^[0-9]{5}(-[0-9]{4})?$/)
    .withMessage('Please provide a valid zip code')
];