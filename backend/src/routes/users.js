const express = require('express');
const { getUsers, getUserById, createUser, updateUser, deleteUser } = require('../controllers/userController');
const { auth, authorize } = require('../middleware/auth');
const { userValidation } = require('../middleware/validation');

const router = express.Router();

router.get('/', auth, authorize('admin'), getUsers);
router.get('/:id', auth, authorize('admin'), getUserById);
router.post('/', auth, authorize('admin'), userValidation, createUser);
router.put('/:id', auth, authorize('admin'), userValidation, updateUser);
router.delete('/:id', auth, authorize('admin'), deleteUser);

module.exports = router;