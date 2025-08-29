const { validationResult } = require('express-validator');
const Mark = require('../models/Mark');

const getMarksByStudent = async (req, res) => {
  try {
    const marks = await Mark.find({ studentId: req.params.studentId })
      .populate('cieId', 'title subject scheduledDate')
      .populate('enteredBy', 'name');
    res.json(marks);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getMarksByCIE = async (req, res) => {
  try {
    const marks = await Mark.find({ cieId: req.params.cieId })
      .populate('studentId', 'name studentId')
      .populate('enteredBy', 'name');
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
    
    let mark = await Mark.findOne({ studentId, cieId });
    if (mark) {
      mark.marksObtained = marksObtained;
      mark.maxMarks = maxMarks;
      mark.enteredBy = req.user._id;
      mark.enteredAt = new Date();
    } else {
      mark = new Mark({
        studentId,
        cieId,
        marksObtained,
        maxMarks,
        enteredBy: req.user._id
      });
    }
    
    await mark.save();
    res.json({ message: 'Marks entered successfully', mark });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getMarksByStudent, getMarksByCIE, enterMarks };