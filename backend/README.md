# IMS Backend

Internal Management System backend built with Node.js, Express.js, and MongoDB.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file with:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ims
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

3. Start MongoDB service

4. Run the server:
```bash
npm run dev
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