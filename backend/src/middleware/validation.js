const { body } = require('express-validator');

const loginValidation = [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 })
];

const userValidation = [
  body('email').isEmail().normalizeEmail(),
  body('name').trim().isLength({ min: 2 }),
  body('password').optional().isLength({ min: 6 }),
  body('role').isIn(['admin', 'hod', 'faculty', 'student'])
];

const departmentValidation = [
  body('name').trim().isLength({ min: 2 }),
  body('code').trim().isLength({ min: 2 }),
  body('hodId').isInt({ min: 1 })
];

const cieValidation = [
  body('title').trim().isLength({ min: 2 }),
  body('subject').trim().isLength({ min: 2 }),
  body('departmentId').isInt({ min: 1 }),
  body('scheduledDate').isISO8601(),
  body('duration').isInt({ min: 1 }),
  body('maxMarks').isInt({ min: 1 }),
  body('venue').trim().isLength({ min: 2 })
];

const markValidation = [
  body('studentId').isInt({ min: 1 }),
  body('cieId').isInt({ min: 1 }),
  body('marksObtained').isNumeric(),
  body('maxMarks').isNumeric()
];

module.exports = {
  loginValidation,
  userValidation,
  departmentValidation,
  cieValidation,
  markValidation
};