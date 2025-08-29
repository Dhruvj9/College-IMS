const sequelize = require('./database');
const { User, Department, Assignment, CIE, Mark } = require('../models');

const migrate = async () => {
  try {
    console.log('Starting database migration...');
    
    // Sync all models
    await sequelize.sync({ force: true });
    console.log('Database tables created successfully!');
    
    // Create default admin user
    const adminUser = await User.create({
      email: 'admin@ims.edu',
      name: 'System Administrator',
      role: 'admin',
      employeeId: 'ADM001',
      password: 'admin123',
      isActive: true
    });
    console.log('Default admin user created!');
    
    // Create sample departments
    const csDept = await Department.create({
      name: 'Computer Science',
      code: 'CS'
    });
    
    const meDept = await Department.create({
      name: 'Mechanical Engineering',
      code: 'ME'
    });
    console.log('Sample departments created!');
    
    // Create sample HODs
    const csHod = await User.create({
      email: 'hod.cs@ims.edu',
      name: 'Dr. Sarah Johnson',
      role: 'hod',
      department: 'Computer Science',
      employeeId: 'HOD001',
      password: 'hod123',
      isActive: true
    });
    
    const meHod = await User.create({
      email: 'hod.me@ims.edu',
      name: 'Dr. Michael Brown',
      role: 'hod',
      department: 'Mechanical Engineering',
      employeeId: 'HOD002',
      password: 'hod123',
      isActive: true
    });
    
    // Assign HODs to departments
    await csDept.update({ hodId: csHod.id });
    await meDept.update({ hodId: meHod.id });
    console.log('HODs assigned to departments!');
    
    // Create sample faculty
    const faculty1 = await User.create({
      email: 'faculty.cs1@ims.edu',
      name: 'Prof. Emma Wilson',
      role: 'faculty',
      department: 'Computer Science',
      employeeId: 'FAC001',
      password: 'faculty123',
      isActive: true
    });
    
    const faculty2 = await User.create({
      email: 'faculty.cs2@ims.edu',
      name: 'Dr. James Davis',
      role: 'faculty',
      department: 'Computer Science',
      employeeId: 'FAC002',
      password: 'faculty123',
      isActive: true
    });
    console.log('Sample faculty created!');
    
    // Create sample students
    const student1 = await User.create({
      email: 'student1@ims.edu',
      name: 'Alex Thompson',
      role: 'student',
      department: 'Computer Science',
      studentId: 'CS2024001',
      password: 'student123',
      isActive: true
    });
    
    const student2 = await User.create({
      email: 'student2@ims.edu',
      name: 'Maria Garcia',
      role: 'student',
      department: 'Computer Science',
      studentId: 'CS2024002',
      password: 'student123',
      isActive: true
    });
    console.log('Sample students created!');
    
    // Create sample CIE
    const cie1 = await CIE.create({
      title: 'Mid-Term Examination',
      subject: 'Database Management Systems',
      facultyId: faculty1.id,
      departmentId: csDept.id,
      scheduledDate: new Date('2024-03-15T09:00:00Z'),
      duration: 120,
      maxMarks: 50,
      venue: 'Room 101',
      instructions: 'Bring calculator and writing materials'
    });
    console.log('Sample CIE created!');
    
    // Create sample marks
    await Mark.create({
      studentId: student1.id,
      cieId: cie1.id,
      marksObtained: 42,
      maxMarks: 50,
      percentage: 84,
      grade: 'A',
      enteredBy: faculty1.id
    });
    
    await Mark.create({
      studentId: student2.id,
      cieId: cie1.id,
      marksObtained: 38,
      maxMarks: 50,
      percentage: 76,
      grade: 'B+',
      enteredBy: faculty1.id
    });
    console.log('Sample marks created!');
    
    console.log('Migration completed successfully!');
    console.log('\nDefault login credentials:');
    console.log('Admin: admin@ims.edu / admin123');
    console.log('HOD: hod.cs@ims.edu / hod123');
    console.log('Faculty: faculty.cs1@ims.edu / faculty123');
    console.log('Student: student1@ims.edu / student123');
    
  } catch (error) {
    console.error('Migration failed:', error);
  } finally {
    await sequelize.close();
  }
};

migrate();