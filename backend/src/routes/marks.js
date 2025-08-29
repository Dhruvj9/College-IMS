const express = require('express');
const { getMarksByStudent, getMarksByCIE, enterMarks } = require('../controllers/markController');
const { auth, authorize } = require('../middleware/auth');
const { markValidation } = require('../middleware/validation');

const router = express.Router();

router.get('/student/:studentId', auth, getMarksByStudent);
router.get('/cie/:cieId', auth, getMarksByCIE);
router.post('/', auth, authorize('faculty'), markValidation, enterMarks);

module.exports = router;