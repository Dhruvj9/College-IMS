const User = require('./User');
const Department = require('./Department');
const Assignment = require('./Assignment');
const CIE = require('./CIE');
const Mark = require('./Mark');

// Define associations
Department.belongsTo(User, { foreignKey: 'hodId', as: 'hod' });
User.hasOne(Department, { foreignKey: 'hodId', as: 'managedDepartment' });

Assignment.belongsTo(User, { foreignKey: 'facultyId', as: 'faculty' });
Assignment.belongsTo(Department, { foreignKey: 'departmentId', as: 'department' });

CIE.belongsTo(User, { foreignKey: 'facultyId', as: 'faculty' });
CIE.belongsTo(Department, { foreignKey: 'departmentId', as: 'department' });

Mark.belongsTo(User, { foreignKey: 'studentId', as: 'student' });
Mark.belongsTo(CIE, { foreignKey: 'cieId', as: 'cie' });
Mark.belongsTo(User, { foreignKey: 'enteredBy', as: 'enteredByUser' });

module.exports = {
  User,
  Department,
  Assignment,
  CIE,
  Mark
};