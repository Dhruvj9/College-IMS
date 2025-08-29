const { Department, User } = require('../models');
const { Op } = require('sequelize');

const getDepartments = async (req, res) => {
  try {
    const departments = await Department.findAll({
      include: [{
        model: User,
        as: 'hod',
        attributes: ['id', 'name', 'email']
      }],
      order: [['createdAt', 'DESC']]
    });

    res.json({ departments });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const createDepartment = async (req, res) => {
  try {
    const { name, code, hodId } = req.body;
    
    const existingDept = await Department.findOne({
      where: { 
        [Op.or]: [{ name }, { code }]
      }
    });
    
    if (existingDept) {
      return res.status(400).json({ 
        message: 'Department with this name or code already exists' 
      });
    }

    if (hodId) {
      const hod = await User.findOne({
        where: { id: hodId, role: 'hod', isActive: true }
      });
      
      if (!hod) {
        return res.status(400).json({ message: 'Invalid HOD selected' });
      }
    }

    const department = await Department.create({ name, code, hodId });
    
    const departmentWithHod = await Department.findByPk(department.id, {
      include: [{
        model: User,
        as: 'hod',
        attributes: ['id', 'name', 'email']
      }]
    });

    res.status(201).json({
      message: 'Department created successfully',
      department: departmentWithHod
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const updateDepartment = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, code, hodId } = req.body;
    
    if (hodId) {
      const hod = await User.findOne({
        where: { id: hodId, role: 'hod', isActive: true }
      });
      
      if (!hod) {
        return res.status(400).json({ message: 'Invalid HOD selected' });
      }
    }

    const [updatedRowsCount] = await Department.update(
      { name, code, hodId },
      { where: { id } }
    );

    if (updatedRowsCount === 0) {
      return res.status(404).json({ message: 'Department not found' });
    }

    const department = await Department.findByPk(id, {
      include: [{
        model: User,
        as: 'hod',
        attributes: ['id', 'name', 'email']
      }]
    });

    res.json({
      message: 'Department updated successfully',
      department
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const deleteDepartment = async (req, res) => {
  try {
    const { id } = req.params;
    
    const deletedRowsCount = await Department.destroy({
      where: { id }
    });

    if (deletedRowsCount === 0) {
      return res.status(404).json({ message: 'Department not found' });
    }

    res.json({ message: 'Department deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getDepartments,
  createDepartment,
  updateDepartment,
  deleteDepartment
};