const mongoose = require('mongoose');

const markSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  cieId: { type: mongoose.Schema.Types.ObjectId, ref: 'CIE', required: true },
  marksObtained: { type: Number, required: true },
  maxMarks: { type: Number, required: true },
  percentage: { type: Number },
  grade: { type: String },
  enteredBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  enteredAt: { type: Date, default: Date.now }
}, { timestamps: true });

markSchema.pre('save', function(next) {
  this.percentage = (this.marksObtained / this.maxMarks) * 100;
  if (this.percentage >= 90) this.grade = 'A+';
  else if (this.percentage >= 80) this.grade = 'A';
  else if (this.percentage >= 70) this.grade = 'B+';
  else if (this.percentage >= 60) this.grade = 'B';
  else if (this.percentage >= 50) this.grade = 'C';
  else this.grade = 'F';
  next();
});

module.exports = mongoose.model('Mark', markSchema);