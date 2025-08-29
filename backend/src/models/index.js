const User = require('./User');
const Department = require('./Department');
const Assignment = require('./Assignment');
const CIE = require('./CIE');
const Mark = require('./Mark');

// Define associations
Department.belongsTo(User, { as: 'hod', foreignKey: 'hodId' });
User.hasOne(Department, { as: 'managedDepartment', foreignKey: 'hodId' });

Assignment.belongsTo(User, { as: 'faculty', foreignKey: 'facultyId' });
Assignment.belongsTo(Department, { foreignKey: 'departmentId' });

CIE.belongsTo(User, { as: 'faculty', foreignKey: 'facultyId' });
CIE.belongsTo(Department, { foreignKey: 'departmentId' });

Mark.belongsTo(User, { as: 'student', foreignKey: 'studentId' });
Mark.belongsTo(CIE, { foreignKey: 'cieId' });
Mark.belongsTo(User, { as: 'enteredByUser', foreignKey: 'enteredBy' });

User.hasMany(Assignment, { as: 'assignments', foreignKey: 'facultyId' });
User.hasMany(CIE, { as: 'cies', foreignKey: 'facultyId' });
User.hasMany(Mark, { as: 'marks', foreignKey: 'studentId' });

Department.hasMany(Assignment, { foreignKey: 'departmentId' });
Department.hasMany(CIE, { foreignKey: 'departmentId' });

CIE.hasMany(Mark, { foreignKey: 'cieId' });

module.exports = {
  User,
  Department,
  Assignment,
  CIE,
  Mark
};