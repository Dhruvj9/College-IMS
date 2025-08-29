const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Mark = sequelize.define('Mark', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  studentId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'id'
    }
  },
  cieId: {
    type: DataTypes.UUID,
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
    type: DataTypes.INTEGER,
    allowNull: false
  },
  percentage: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: false
  },
  grade: {
    type: DataTypes.STRING(2),
    allowNull: false
  },
  enteredBy: {
    type: DataTypes.UUID,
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
}, {
  hooks: {
    beforeCreate: (mark) => {
      mark.percentage = (mark.marksObtained / mark.maxMarks) * 100;
      
      // Calculate grade based on percentage
      if (mark.percentage >= 90) mark.grade = 'A+';
      else if (mark.percentage >= 80) mark.grade = 'A';
      else if (mark.percentage >= 70) mark.grade = 'B+';
      else if (mark.percentage >= 60) mark.grade = 'B';
      else if (mark.percentage >= 50) mark.grade = 'C';
      else if (mark.percentage >= 40) mark.grade = 'D';
      else mark.grade = 'F';
    },
    beforeUpdate: (mark) => {
      if (mark.changed('marksObtained') || mark.changed('maxMarks')) {
        mark.percentage = (mark.marksObtained / mark.maxMarks) * 100;
        
        // Calculate grade based on percentage
        if (mark.percentage >= 90) mark.grade = 'A+';
        else if (mark.percentage >= 80) mark.grade = 'A';
        else if (mark.percentage >= 70) mark.grade = 'B+';
        else if (mark.percentage >= 60) mark.grade = 'B';
        else if (mark.percentage >= 50) mark.grade = 'C';
        else if (mark.percentage >= 40) mark.grade = 'D';
        else mark.grade = 'F';
      }
    }
  }
});

module.exports = Mark;