const express = require('express');
const {
  getMarks,
  enterMarks,
  updateMarks,
  deleteMarks
} = require('../controllers/markController');
const { authenticate, authorize } = require('../middleware/auth');
const { validateMark } = require('../middleware/validation');

const router = express.Router();

router.use(authenticate);

router.get('/', getMarks);
router.post('/', authorize('faculty'), validateMark, enterMarks);
router.put('/:id', authorize('faculty'), updateMarks);
router.delete('/:id', authorize('faculty'), deleteMarks);

module.exports = router;