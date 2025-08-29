require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const connectDB = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('MongoDB connected');
};

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'hod', 'faculty', 'student'], required: true },
  department: { type: String },
  employeeId: { type: String },
  studentId: { type: String },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

const departmentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  code: { type: String, required: true, unique: true },
  hodId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

const User = mongoose.model('User', userSchema);
const Department = mongoose.model('Department', departmentSchema);

const seedData = async () => {
  try {
    await connectDB();
    
    await User.deleteMany({});
    await Department.deleteMany({});
    
    const hashedPassword = await bcrypt.hash('password123', 12);
    
    const users = await User.insertMany([
      {
        email: 'admin@ims.edu',
        name: 'System Administrator',
        password: hashedPassword,
        role: 'admin',
        employeeId: 'ADM001',
        isActive: true
      },
      {
        email: 'hod.cs@ims.edu',
        name: 'Dr. Sarah Johnson',
        password: hashedPassword,
        role: 'hod',
        department: 'Computer Science',
        employeeId: 'HOD001',
        isActive: true
      },
      {
        email: 'faculty.cs1@ims.edu',
        name: 'Prof. Emma Wilson',
        password: hashedPassword,
        role: 'faculty',
        department: 'Computer Science',
        employeeId: 'FAC001',
        isActive: true
      },
      {
        email: 'student1@ims.edu',
        name: 'Alex Thompson',
        password: hashedPassword,
        role: 'student',
        department: 'Computer Science',
        studentId: 'CS2024001',
        isActive: true
      }
    ]);
    
    await Department.insertMany([
      {
        name: 'Computer Science',
        code: 'CS',
        hodId: users[1]._id
      }
    ]);
    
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