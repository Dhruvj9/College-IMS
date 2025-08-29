const mongoose = require('mongoose');

const cieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subject: { type: String, required: true },
  facultyId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  departmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Department', required: true },
  scheduledDate: { type: Date, required: true },
  duration: { type: Number, required: true },
  maxMarks: { type: Number, required: true },
  venue: { type: String, required: true },
  instructions: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('CIE', cieSchema);