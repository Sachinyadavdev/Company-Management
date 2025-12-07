# Company-Management

A full-stack PERN (PostgreSQL, Express, React, Node.js) application for managing company operations, including employee attendance, supply chain management, and administrative tasks.

## Project Structure

This project follows a split architecture with separate `backend` and `frontend` directories:

- **Backend**: Node.js/Express API with PostgreSQL database using Sequelize ORM
- **Frontend**: React application for web interface
- **Database Setup**: SQL scripts and seed data for PostgreSQL

## Tech Stack

- **Frontend**: React, Axios
- **Backend**: Node.js, Express.js, Sequelize ORM
- **Database**: PostgreSQL
- **Authentication**: JWT (JSON Web Tokens)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Company-Management
```

2. Install backend dependencies:
```bash
cd backend
npm install
```

3. Install frontend dependencies:
```bash
cd ../frontend
npm install
```

4. Set up environment variables:
   - Create a `.env` file in the `backend` directory
   - Configure your database connection and JWT secret

5. Initialize the database:
```bash
psql -U your_username -d your_database -f db-setup/init.sql
```

6. Seed initial data:
```bash
cd backend
node ../db-setup/seed.js
```

### Running the Application

1. Start the backend server:
```bash
cd backend
npm start
```

2. Start the frontend development server:
```bash
cd frontend
npm start
```

The backend API will run on `http://localhost:5000` (or your configured port)
The frontend will run on `http://localhost:3000`

## Features

- **Authentication**: Secure login/logout with JWT
- **Role-Based Access Control**: Admin and Employee roles
- **Supply Management**: CRUD operations for goods, inventory, and timing data
- **Employee Attendance**: Track and manage employee attendance
- **Admin Dashboard**: Comprehensive view for administrators

## Future Enhancements

- React Native mobile application (will share the same backend API)
- Advanced reporting and analytics
- Real-time notifications

## License

This project is licensed under the MIT License.
