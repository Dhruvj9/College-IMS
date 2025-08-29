require('dotenv').config();
const { connectDB } = require('../src/config/database');
const { User, Department } = require('../src/models');

const seedData = async () => {
  try {
    await connectDB();
    
    await User.destroy({ where: {} });
    await Department.destroy({ where: {} });
    
    const users = await User.bulkCreate([
      {
        email: 'admin@ims.edu',
        name: 'System Administrator',
        password: 'password123',
        role: 'admin',
        employeeId: 'ADM001',
        isActive: true
      },
      {
        email: 'hod.cs@ims.edu',
        name: 'Dr. Sarah Johnson',
        password: 'password123',
        role: 'hod',
        department: 'Computer Science',
        employeeId: 'HOD001',
        isActive: true
      },
      {
        email: 'faculty.cs1@ims.edu',
        name: 'Prof. Emma Wilson',
        password: 'password123',
        role: 'faculty',
        department: 'Computer Science',
        employeeId: 'FAC001',
        isActive: true
      },
      {
        email: 'student1@ims.edu',
        name: 'Alex Thompson',
        password: 'password123',
        role: 'student',
        department: 'Computer Science',
        studentId: 'CS2024001',
        isActive: true
      }
    ]);
    
    await Department.create({
      name: 'Computer Science',
      code: 'CS',
      hodId: users[1].id
    });
    
    console.log('Sample data created successfully!');
    console.log('Login credentials:');
    console.log('Admin: admin@ims.edu / password123');
    console.log('HOD: hod.cs@ims.edu / password123');
    console.log('Faculty: faculty.cs1@ims.edu / password123');
    console.log('Student: student1@ims.edu / password123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();