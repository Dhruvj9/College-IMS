const { Mark, User, CIE } = require('../models');
const { Op } = require('sequelize');

const getMarks = async (req, res) => {
  try {
    const { cieId, studentId } = req.query;
    const whereClause = {};
    
    if (cieId) whereClause.cieId = cieId;
    if (studentId) whereClause.studentId = studentId;
    
    // Role-based filtering
    if (req.user.role === 'student') {
      whereClause.studentId = req.user.id;
    } else if (req.user.role === 'faculty') {
      // Faculty can see marks for CIEs they created
      const cies = await CIE.findAll({
        where: { facultyId: req.user.id },
        attributes: ['id']
      });
      const cieIds = cies.map(cie => cie.id);
      whereClause.cieId = { [Op.in]: cieIds };
    }

    const marks = await Mark.findAll({
      where: whereClause,
      include: [
        {
          model: User,
          as: 'student',
          attributes: ['id', 'name', 'studentId']
        },
        {
          model: CIE,
          attributes: ['id', 'title', 'subject', 'maxMarks']
        },
        {
          model: User,
          as: 'enteredByUser',
          attributes: ['id', 'name']
        }
      ],
      order: [['enteredAt', 'DESC']]
    });

    res.json({ marks });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const enterMarks = async (req, res) => {
  try {
    const { studentId, cieId, marksObtained, maxMarks } = req.body;
    
    // Verify CIE belongs to the faculty
    const cie = await CIE.findOne({
      where: { id: cieId, facultyId: req.user.id }
    });
    
    if (!cie) {
      return res.status(403).json({ message: 'Access denied. CIE not found or not assigned to you.' });
    }
    
    // Check if marks already exist
    const existingMark = await Mark.findOne({
      where: { studentId, cieId }
    });
    
    if (existingMark) {
      return res.status(400).json({ message: 'Marks already entered for this student and CIE' });
    }

    const mark = await Mark.create({
      studentId,
      cieId,
      marksObtained,
      maxMarks,
      enteredBy: req.user.id
    });

    const markWithDetails = await Mark.findByPk(mark.id, {
      include: [
        {
          model: User,
          as: 'student',
          attributes: ['id', 'name', 'studentId']
        },
        {
          model: CIE,
          attributes: ['id', 'title', 'subject']
        }
      ]
    });

    res.status(201).json({
      message: 'Marks entered successfully',
      mark: markWithDetails
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const updateMarks = async (req, res) => {
  try {
    const { id } = req.params;
    const { marksObtained, maxMarks } = req.body;
    
    // Verify the mark belongs to a CIE created by the faculty
    const mark = await Mark.findByPk(id, {
      include: [{
        model: CIE,
        where: { facultyId: req.user.id }
      }]
    });
    
    if (!mark) {
      return res.status(403).json({ message: 'Access denied. Mark not found or not authorized.' });
    }

    await mark.update({
      marksObtained,
      maxMarks,
      enteredBy: req.user.id,
      enteredAt: new Date()
    });

    const updatedMark = await Mark.findByPk(id, {
      include: [
        {
          model: User,
          as: 'student',
          attributes: ['id', 'name', 'studentId']
        },
        {
          model: CIE,
          attributes: ['id', 'title', 'subject']
        }
      ]
    });

    res.json({
      message: 'Marks updated successfully',
      mark: updatedMark
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const deleteMarks = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Verify the mark belongs to a CIE created by the faculty
    const mark = await Mark.findByPk(id, {
      include: [{
        model: CIE,
        where: { facultyId: req.user.id }
      }]
    });
    
    if (!mark) {
      return res.status(403).json({ message: 'Access denied. Mark not found or not authorized.' });
    }

    await mark.destroy();

    res.json({ message: 'Marks deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getMarks,
  enterMarks,
  updateMarks,
  deleteMarks
};