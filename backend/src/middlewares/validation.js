import { body, validationResult } from 'express-validator';

const validateEvent = [
  body('title').trim().isLength({ min: 5, max: 100 })
    .withMessage('Title should be in 5 to 100 characters'),
  body('description').trim().isLength({ min: 20 })
    .withMessage('Description should contain at least 20 characters'),
  body('date').isISO8601()
    .withMessage('Invalid date format'),
  body('location').trim().notEmpty()
    .withMessage('Location is required'),   
  body('capacity').isInt({ min: 1 })
    .withMessage('Capacity should be at least 1'),
  
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) 
        {
        
            return res.status(400).json({ errors: errors.array() });
        }
    next();
  }
];

const validateRegister = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Invalid email format'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

const validateLogin = [
  body('email').isEmail().withMessage('Invalid email format'),
  body('password').notEmpty().withMessage('Password is required'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

export { validateEvent, validateRegister, validateLogin };