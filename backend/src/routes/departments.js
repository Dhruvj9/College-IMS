const express = require('express');
const { getDepartments, getDepartmentById, createDepartment, updateDepartment, deleteDepartment } = require('../controllers/departmentController');
const { auth, authorize } = require('../middleware/auth');
const { departmentValidation } = require('../middleware/validation');

const router = express.Router();

router.get('/', auth, getDepartments);
router.get('/:id', auth, getDepartmentById);
router.post('/', auth, authorize('admin'), departmentValidation, createDepartment);
router.put('/:id', auth, authorize('admin'), departmentValidation, updateDepartment);
router.delete('/:id', auth, authorize('admin'), deleteDepartment);

module.exports = router;