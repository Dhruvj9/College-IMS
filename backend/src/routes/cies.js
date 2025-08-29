const express = require('express');
const {
  getCIEs,
  createCIE,
  updateCIE,
  deleteCIE
} = require('../controllers/cieController');
const { authenticate, authorize } = require('../middleware/auth');
const { validateCIE } = require('../middleware/validation');

const router = express.Router();

router.use(authenticate);

router.get('/', getCIEs);
router.post('/', authorize('faculty'), validateCIE, createCIE);
router.put('/:id', authorize('faculty', 'admin'), updateCIE);
router.delete('/:id', authorize('faculty', 'admin'), deleteCIE);

module.exports = router;