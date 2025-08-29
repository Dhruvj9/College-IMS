# IMS Backend - MySQL Version

Internal Management System backend built with Node.js, Express.js, and MySQL.

## Setup

1. Install MySQL and create database:
```sql
CREATE DATABASE ims;
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with:
```
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=ims
DB_USER=root
DB_PASSWORD=your_mysql_password
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

4. Run the server (will auto-create tables):
```bash
npm run dev
```

5. Seed sample data:
```bash
npm run seed
```

## API Endpoints

### Authentication
- POST `/api/auth/login` - Login user
- POST `/api/auth/logout` - Logout user

### Users (Admin only)
- GET `/api/users` - Get all users
- GET `/api/users/:id` - Get user by ID
- POST `/api/users` - Create user
- PUT `/api/users/:id` - Update user
- DELETE `/api/users/:id` - Delete user

### Departments
- GET `/api/departments` - Get all departments
- GET `/api/departments/:id` - Get department by ID
- POST `/api/departments` - Create department (Admin only)
- PUT `/api/departments/:id` - Update department (Admin only)
- DELETE `/api/departments/:id` - Delete department (Admin only)

### CIEs
- GET `/api/cies` - Get all CIEs
- GET `/api/cies/faculty/:facultyId` - Get CIEs by faculty
- POST `/api/cies` - Create CIE (Faculty only)
- PUT `/api/cies/:id` - Update CIE (Faculty only)
- DELETE `/api/cies/:id` - Delete CIE (Faculty only)

### Marks
- GET `/api/marks/student/:studentId` - Get marks by student
- GET `/api/marks/cie/:cieId` - Get marks by CIE
- POST `/api/marks` - Enter/update marks (Faculty only)