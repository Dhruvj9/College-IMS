const { validationResult } = require('express-validator');
const CIE = require('../models/CIE');

const getCIEs = async (req, res) => {
  try {
    const cies = await CIE.find().populate('facultyId', 'name').populate('departmentId', 'name');
    res.json(cies);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getCIEsByFaculty = async (req, res) => {
  try {
    const cies = await CIE.find({ facultyId: req.params.facultyId }).populate('departmentId', 'name');
    res.json(cies);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const createCIE = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const cie = new CIE({ ...req.body, facultyId: req.user._id });
    await cie.save();
    res.status(201).json({ message: 'CIE scheduled successfully', cie });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const updateCIE = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const cie = await CIE.findOne({ _id: req.params.id, facultyId: req.user._id });
    if (!cie) return res.status(404).json({ message: 'CIE not found or unauthorized' });

    Object.assign(cie, req.body);
    await cie.save();
    res.json(cie);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const deleteCIE = async (req, res) => {
  try {
    const cie = await CIE.findOneAndDelete({ _id: req.params.id, facultyId: req.user._id });
    if (!cie) return res.status(404).json({ message: 'CIE not found or unauthorized' });
    res.json({ message: 'CIE deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getCIEs, getCIEsByFaculty, createCIE, updateCIE, deleteCIE };