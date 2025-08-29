const { CIE, User, Department, Mark } = require('../models');
const { Op } = require('sequelize');

const getCIEs = async (req, res) => {
  try {
    const { departmentId, facultyId, upcoming } = req.query;
    const whereClause = {};
    
    // Role-based filtering
    if (req.user.role === 'faculty') {
      whereClause.facultyId = req.user.id;
    } else if (req.user.role === 'hod') {
      const department = await Department.findOne({
        where: { hodId: req.user.id }
      });
      if (department) {
        whereClause.departmentId = department.id;
      }
    }
    
    if (departmentId) whereClause.departmentId = departmentId;
    if (facultyId) whereClause.facultyId = facultyId;
    
    if (upcoming === 'true') {
      whereClause.scheduledDate = {
        [Op.gte]: new Date()
      };
    }

    const cies = await CIE.findAll({
      where: whereClause,
      include: [
        {
          model: User,
          as: 'faculty',
          attributes: ['id', 'name', 'email']
        },
        {
          model: Department,
          attributes: ['id', 'name', 'code']
        }
      ],
      order: [['scheduledDate', 'ASC']]
    });

    res.json({ cies });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const createCIE = async (req, res) => {
  try {
    const { title, subject, departmentId, scheduledDate, duration, maxMarks, venue, instructions } = req.body;
    
    const cie = await CIE.create({
      title,
      subject,
      facultyId: req.user.id,
      departmentId,
      scheduledDate,
      duration,
      maxMarks,
      venue,
      instructions
    });

    const cieWithDetails = await CIE.findByPk(cie.id, {
      include: [
        {
          model: User,
          as: 'faculty',
          attributes: ['id', 'name', 'email']
        },
        {
          model: Department,
          attributes: ['id', 'name', 'code']
        }
      ]
    });

    res.status(201).json({
      message: 'CIE scheduled successfully',
      cie: cieWithDetails
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const updateCIE = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    
    // Ensure faculty can only update their own CIEs
    const whereClause = { id };
    if (req.user.role === 'faculty') {
      whereClause.facultyId = req.user.id;
    }

    const [updatedRowsCount] = await CIE.update(updates, {
      where: whereClause
    });

    if (updatedRowsCount === 0) {
      return res.status(404).json({ message: 'CIE not found or access denied' });
    }

    const cie = await CIE.findByPk(id, {
      include: [
        {
          model: User,
          as: 'faculty',
          attributes: ['id', 'name', 'email']
        },
        {
          model: Department,
          attributes: ['id', 'name', 'code']
        }
      ]
    });

    res.json({
      message: 'CIE updated successfully',
      cie
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const deleteCIE = async (req, res) => {
  try {
    const { id } = req.params;
    
    const whereClause = { id };
    if (req.user.role === 'faculty') {
      whereClause.facultyId = req.user.id;
    }

    const deletedRowsCount = await CIE.destroy({
      where: whereClause
    });

    if (deletedRowsCount === 0) {
      return res.status(404).json({ message: 'CIE not found or access denied' });
    }

    res.json({ message: 'CIE deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getCIEs,
  createCIE,
  updateCIE,
  deleteCIE
};