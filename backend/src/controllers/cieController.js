const { validationResult } = require('express-validator');
const { CIE, User, Department } = require('../models');

const getCIEs = async (req, res) => {
  try {
    const cies = await CIE.findAll({
      include: [
        { model: User, as: 'faculty', attributes: ['name'] },
        { model: Department, as: 'department', attributes: ['name'] }
      ]
    });
    res.json(cies);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getCIEsByFaculty = async (req, res) => {
  try {
    const cies = await CIE.findAll({
      where: { facultyId: req.params.facultyId },
      include: [{ model: Department, as: 'department', attributes: ['name'] }]
    });
    res.json(cies);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const createCIE = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const cie = await CIE.create({ ...req.body, facultyId: req.user.id });
    res.status(201).json({ message: 'CIE scheduled successfully', cie });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const updateCIE = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const [updated] = await CIE.update(req.body, {
      where: { id: req.params.id, facultyId: req.user.id }
    });
    if (!updated) return res.status(404).json({ message: 'CIE not found or unauthorized' });

    const cie = await CIE.findByPk(req.params.id);
    res.json(cie);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const deleteCIE = async (req, res) => {
  try {
    const deleted = await CIE.destroy({
      where: { id: req.params.id, facultyId: req.user.id }
    });
    if (!deleted) return res.status(404).json({ message: 'CIE not found or unauthorized' });
    res.json({ message: 'CIE deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getCIEs, getCIEsByFaculty, createCIE, updateCIE, deleteCIE };