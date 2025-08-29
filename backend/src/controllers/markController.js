const { validationResult } = require('express-validator');
const { Mark, User, CIE } = require('../models');

const getMarksByStudent = async (req, res) => {
  try {
    const marks = await Mark.findAll({
      where: { studentId: req.params.studentId },
      include: [
        { model: CIE, as: 'cie', attributes: ['title', 'subject', 'scheduledDate'] },
        { model: User, as: 'enteredByUser', attributes: ['name'] }
      ]
    });
    res.json(marks);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getMarksByCIE = async (req, res) => {
  try {
    const marks = await Mark.findAll({
      where: { cieId: req.params.cieId },
      include: [
        { model: User, as: 'student', attributes: ['name', 'studentId'] },
        { model: User, as: 'enteredByUser', attributes: ['name'] }
      ]
    });
    res.json(marks);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const enterMarks = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { studentId, cieId, marksObtained, maxMarks } = req.body;
    
    const [mark, created] = await Mark.upsert({
      studentId,
      cieId,
      marksObtained,
      maxMarks,
      enteredBy: req.user.id,
      enteredAt: new Date()
    });
    
    res.json({ message: 'Marks entered successfully', mark });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getMarksByStudent, getMarksByCIE, enterMarks };