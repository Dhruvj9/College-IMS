const express = require('express');
const {
  getDepartments,
  createDepartment,
  updateDepartment,
  deleteDepartment
} = require('../controllers/departmentController');
const { authenticate, authorize } = require('../middleware/auth');
const { validateDepartment } = require('../middleware/validation');

const router = express.Router();

router.use(authenticate);

router.get('/', getDepartments);
router.post('/', authorize('admin'), validateDepartment, createDepartment);
router.put('/:id', authorize('admin'), validateDepartment, updateDepartment);
router.delete('/:id', authorize('admin'), deleteDepartment);

module.exports = router;