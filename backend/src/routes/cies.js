const express = require('express');
const { getCIEs, getCIEsByFaculty, createCIE, updateCIE, deleteCIE } = require('../controllers/cieController');
const { auth, authorize } = require('../middleware/auth');
const { cieValidation } = require('../middleware/validation');

const router = express.Router();

router.get('/', auth, getCIEs);
router.get('/faculty/:facultyId', auth, getCIEsByFaculty);
router.post('/', auth, authorize('faculty'), cieValidation, createCIE);
router.put('/:id', auth, authorize('faculty'), cieValidation, updateCIE);
router.delete('/:id', auth, authorize('faculty'), deleteCIE);

module.exports = router;