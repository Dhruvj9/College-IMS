const express = require('express');
const {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
  toggleUserStatus
} = require('../controllers/userController');
const { authenticate, authorize } = require('../middleware/auth');
const { validateUser } = require('../middleware/validation');

const router = express.Router();

router.use(authenticate);

router.get('/', authorize('admin', 'hod'), getUsers);
router.post('/', authorize('admin'), validateUser, createUser);
router.put('/:id', authorize('admin'), updateUser);
router.delete('/:id', authorize('admin'), deleteUser);
router.patch('/:id/toggle-status', authorize('admin'), toggleUserStatus);

module.exports = router;