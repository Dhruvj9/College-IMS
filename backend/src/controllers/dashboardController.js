const { User, Department, CIE, Mark, Assignment } = require('../models');
const { Op } = require('sequelize');

const getAdminStats = async (req, res) => {
  try {
    const totalUsers = await User.count();
    const activeUsers = await User.count({ where: { isActive: true } });
    const totalDepartments = await Department.count();
    const totalFaculty = await User.count({ where: { role: 'faculty' } });
    const totalStudents = await User.count({ where: { role: 'student' } });
    const totalCIEs = await CIE.count();
    
    const usersByRole = await User.findAll({
      attributes: ['role', [User.sequelize.fn('COUNT', User.sequelize.col('role')), 'count']],
      group: ['role']
    });

    res.json({
      totalUsers,
      activeUsers,
      totalDepartments,
      totalFaculty,
      totalStudents,
      totalCIEs,
      usersByRole: usersByRole.reduce((acc, item) => {
        acc[item.role] = parseInt(item.dataValues.count);
        return acc;
      }, {})
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getHODStats = async (req, res) => {
  try {
    const department = await Department.findOne({
      where: { hodId: req.user.id }
    });
    
    if (!department) {
      return res.status(404).json({ message: 'Department not found for this HOD' });
    }

    const facultyCount = await User.count({
      where: { 
        role: 'faculty',
        department: department.name,
        isActive: true
      }
    });

    const studentCount = await User.count({
      where: { 
        role: 'student',
        department: department.name,
        isActive: true
      }
    });

    const totalCIEs = await CIE.count({
      where: { departmentId: department.id }
    });

    const upcomingCIEs = await CIE.count({
      where: { 
        departmentId: department.id,
        scheduledDate: { [Op.gte]: new Date() }
      }
    });

    const totalAssignments = await Assignment.count({
      where: { departmentId: department.id }
    });

    res.json({
      department: {
        id: department.id,
        name: department.name,
        code: department.code
      },
      facultyCount,
      studentCount,
      totalCIEs,
      upcomingCIEs,
      totalAssignments
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getFacultyStats = async (req, res) => {
  try {
    const totalCIEs = await CIE.count({
      where: { facultyId: req.user.id }
    });

    const upcomingCIEs = await CIE.count({
      where: { 
        facultyId: req.user.id,
        scheduledDate: { [Op.gte]: new Date() }
      }
    });

    const completedCIEs = await CIE.count({
      where: { 
        facultyId: req.user.id,
        scheduledDate: { [Op.lt]: new Date() }
      }
    });

    const totalMarksEntered = await Mark.count({
      where: { enteredBy: req.user.id }
    });

    const studentsEvaluated = await Mark.count({
      where: { enteredBy: req.user.id },
      distinct: true,
      col: 'studentId'
    });

    const recentCIEs = await CIE.findAll({
      where: { facultyId: req.user.id },
      order: [['scheduledDate', 'DESC']],
      limit: 5,
      attributes: ['id', 'title', 'subject', 'scheduledDate', 'venue']
    });

    res.json({
      totalCIEs,
      upcomingCIEs,
      completedCIEs,
      totalMarksEntered,
      studentsEvaluated,
      recentCIEs
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getStudentStats = async (req, res) => {
  try {
    const totalMarks = await Mark.count({
      where: { studentId: req.user.id }
    });

    const upcomingCIEs = await CIE.count({
      where: { 
        scheduledDate: { [Op.gte]: new Date() },
        departmentId: {
          [Op.in]: User.sequelize.literal(`(
            SELECT d.id FROM Departments d 
            WHERE d.name = '${req.user.department}'
          )`)
        }
      }
    });

    const averagePercentage = await Mark.findOne({
      where: { studentId: req.user.id },
      attributes: [[User.sequelize.fn('AVG', User.sequelize.col('percentage')), 'avgPercentage']]
    });

    const recentMarks = await Mark.findAll({
      where: { studentId: req.user.id },
      include: [{
        model: CIE,
        attributes: ['title', 'subject', 'scheduledDate']
      }],
      order: [['enteredAt', 'DESC']],
      limit: 5
    });

    const gradeDistribution = await Mark.findAll({
      where: { studentId: req.user.id },
      attributes: ['grade', [User.sequelize.fn('COUNT', User.sequelize.col('grade')), 'count']],
      group: ['grade']
    });

    res.json({
      totalMarks,
      upcomingCIEs,
      averagePercentage: parseFloat(averagePercentage?.dataValues?.avgPercentage || 0).toFixed(2),
      recentMarks,
      gradeDistribution: gradeDistribution.reduce((acc, item) => {
        acc[item.grade] = parseInt(item.dataValues.count);
        return acc;
      }, {})
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getAdminStats,
  getHODStats,
  getFacultyStats,
  getStudentStats
};