# IMS Backend - Internal Management System

A comprehensive backend API for managing academic operations within an educational institution.

## Features

- **Authentication & Authorization**: JWT-based authentication with role-based access control
- **User Management**: CRUD operations for Admin, HOD, Faculty, and Student roles
- **Department Management**: Department creation and HOD assignment
- **CIE Management**: Continuous Internal Evaluation scheduling and management
- **Marks Management**: Grade entry and automatic calculation system
- **Dashboard Analytics**: Role-specific statistics and insights

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MySQL with Sequelize ORM
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcrypt, helmet, rate limiting
- **Validation**: express-validator

## Installation

1. Clone the repository and navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env
```
Edit `.env` file with your database credentials and JWT secret.

4. Set up MySQL database:
- Create a MySQL database named `ims_db`
- Update database credentials in `.env` file

5. Run database migration:
```bash
npm run migrate
```

6. Start the server:
```bash
# Development
npm run dev

# Production
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### User Management (Admin only)
- `GET /api/users` - Get all users with filtering
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user
- `PATCH /api/users/:id/toggle-status` - Toggle user active status

### Department Management
- `GET /api/departments` - Get all departments
- `POST /api/departments` - Create department (Admin only)
- `PUT /api/departments/:id` - Update department (Admin only)
- `DELETE /api/departments/:id` - Delete department (Admin only)

### CIE Management
- `GET /api/cies` - Get CIEs (role-based filtering)
- `POST /api/cies` - Create CIE (Faculty only)
- `PUT /api/cies/:id` - Update CIE (Faculty/Admin)
- `DELETE /api/cies/:id` - Delete CIE (Faculty/Admin)

### Marks Management
- `GET /api/marks` - Get marks (role-based filtering)
- `POST /api/marks` - Enter marks (Faculty only)
- `PUT /api/marks/:id` - Update marks (Faculty only)
- `DELETE /api/marks/:id` - Delete marks (Faculty only)

### Dashboard Analytics
- `GET /api/dashboard/admin` - Admin statistics
- `GET /api/dashboard/hod` - HOD statistics
- `GET /api/dashboard/faculty` - Faculty statistics
- `GET /api/dashboard/student` - Student statistics

## Default Login Credentials

After running the migration, use these credentials:

- **Admin**: admin@ims.edu / admin123
- **HOD**: hod.cs@ims.edu / hod123
- **Faculty**: faculty.cs1@ims.edu / faculty123
- **Student**: student1@ims.edu / student123

## Database Schema

### Users Table
- Stores all user types (Admin, HOD, Faculty, Student)
- Includes role-based fields (employeeId, studentId)
- Password hashing with bcrypt

### Departments Table
- Department information with HOD assignment
- Unique name and code constraints

### CIEs Table
- Continuous Internal Evaluation details
- Faculty and department associations

### Marks Table
- Student marks with automatic grade calculation
- Percentage calculation and grade assignment

### Associations
- Department belongs to User (HOD)
- CIE belongs to User (Faculty) and Department
- Mark belongs to User (Student), CIE, and User (EnteredBy)

## Security Features

- JWT authentication with expiration
- Password hashing with bcrypt
- Role-based access control
- Request rate limiting
- Input validation and sanitization
- CORS configuration
- Helmet security headers

## Environment Variables

```env
NODE_ENV=development
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=ims_db
DB_USER=root
DB_PASSWORD=your_password
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d
```

## Development

```bash
# Install dependencies
npm install

# Run in development mode with auto-reload
npm run dev

# Run database migration
npm run migrate
```

## Production Deployment

1. Set `NODE_ENV=production` in environment variables
2. Use a strong JWT secret
3. Configure proper database credentials
4. Set up SSL/TLS certificates
5. Use a process manager like PM2
6. Configure reverse proxy (nginx/Apache)
7. Set up database backups
8. Monitor logs and performance

## API Response Format

### Success Response
```json
{
  "message": "Operation successful",
  "data": { ... }
}
```

### Error Response
```json
{
  "message": "Error description",
  "errors": [ ... ] // For validation errors
}
```

## Grade Calculation

Automatic grade assignment based on percentage:
- A+: 90-100%
- A: 80-89%
- B+: 70-79%
- B: 60-69%
- C: 50-59%
- D: 40-49%
- F: Below 40%