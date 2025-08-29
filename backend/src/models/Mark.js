const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Mark = sequelize.define('Mark', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  studentId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'id'
    }
  },
  cieId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'CIEs',
      key: 'id'
    }
  },
  marksObtained: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: false
  },
  maxMarks: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: false
  },
  percentage: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: true
  },
  grade: {
    type: DataTypes.STRING(2),
    allowNull: true
  },
  enteredBy: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'id'
    }
  },
  enteredAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
});

Mark.beforeSave((mark) => {
  mark.percentage = (mark.marksObtained / mark.maxMarks) * 100;
  if (mark.percentage >= 90) mark.grade = 'A+';
  else if (mark.percentage >= 80) mark.grade = 'A';
  else if (mark.percentage >= 70) mark.grade = 'B+';
  else if (mark.percentage >= 60) mark.grade = 'B';
  else if (mark.percentage >= 50) mark.grade = 'C';
  else mark.grade = 'F';
});

module.exports = Mark;