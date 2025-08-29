const { body, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
};

const validateLogin = [
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  handleValidationErrors
];

const validateUser = [
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('name').notEmpty().withMessage('Name is required'),
  body('role').isIn(['admin', 'hod', 'faculty', 'student']).withMessage('Invalid role'),
  handleValidationErrors
];

const validateDepartment = [
  body('name').notEmpty().withMessage('Department name is required'),
  body('code').isLength({ min: 2, max: 10 }).withMessage('Department code must be 2-10 characters'),
  handleValidationErrors
];

const validateCIE = [
  body('title').notEmpty().withMessage('Title is required'),
  body('subject').notEmpty().withMessage('Subject is required'),
  body('scheduledDate').isISO8601().withMessage('Valid scheduled date is required'),
  body('duration').isInt({ min: 1 }).withMessage('Duration must be a positive integer'),
  body('maxMarks').isInt({ min: 1 }).withMessage('Max marks must be a positive integer'),
  body('venue').notEmpty().withMessage('Venue is required'),
  handleValidationErrors
];

const validateMark = [
  body('studentId').isUUID().withMessage('Valid student ID is required'),
  body('cieId').isUUID().withMessage('Valid CIE ID is required'),
  body('marksObtained').isFloat({ min: 0 }).withMessage('Marks obtained must be a positive number'),
  body('maxMarks').isInt({ min: 1 }).withMessage('Max marks must be a positive integer'),
  handleValidationErrors
];

module.exports = {
  validateLogin,
  validateUser,
  validateDepartment,
  validateCIE,
  validateMark
};