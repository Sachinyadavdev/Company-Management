# Company Management - Setup Guide

This guide will walk you through setting up the Company Management PERN stack application.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **PostgreSQL** (v12 or higher) - [Download](https://www.postgresql.org/download/)
- **npm** or **yarn** package manager (comes with Node.js)

## Installation Steps

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd Company-Management
```

### 2. Database Setup

#### 2.1 Create PostgreSQL Database

Open PostgreSQL command line (psql) or use pgAdmin:

```sql
CREATE DATABASE company_management;
```

#### 2.2 Initialize Database Schema

Run the SQL initialization script:

```bash
psql -U postgres -d company_management -f db-setup/init.sql
```

Or if using pgAdmin:
1. Open pgAdmin
2. Connect to your PostgreSQL server
3. Right-click on the `company_management` database
4. Select "Query Tool"
5. Open and execute `db-setup/init.sql`

#### 2.3 Seed Initial Data

Install dependencies for the seed script:

```bash
cd db-setup
npm install
```

Run the seed script:

```bash
npm run seed
```

Or directly:

```bash
node seed.js
```

This will create:
- An admin user (username: `admin`, password: `admin123`)
- Sample employees
- Sample supply inventory data

### 3. Backend Setup

#### 3.1 Install Backend Dependencies

```bash
cd backend
npm install
```

#### 3.2 Configure Environment Variables

Create a `.env` file in the `backend` directory (or copy from `.env.example`):

```bash
copy .env.example .env
```

Edit the `.env` file with your database credentials:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=company_management
DB_USER=postgres
DB_PASSWORD=your_actual_password

# JWT Configuration
JWT_SECRET=your_secure_random_secret_key_here
JWT_EXPIRE=7d

# CORS Configuration
FRONTEND_URL=http://localhost:3000
```

**Important:** Change the `JWT_SECRET` to a secure random string and update `DB_PASSWORD` with your PostgreSQL password.

#### 3.3 Start the Backend Server

Development mode (with auto-reload):

```bash
npm run dev
```

Or production mode:

```bash
npm start
```

The backend API will be running at `http://localhost:5000`

### 4. Frontend Setup

#### 4.1 Install Frontend Dependencies

Open a new terminal window:

```bash
cd frontend
npm install
```

#### 4.2 Start the Frontend Development Server

```bash
npm start
```

The React application will open automatically at `http://localhost:3000`

### 5. Running Both Frontend and Backend Together

From the root directory, you can install and run both servers simultaneously:

#### 5.1 Install Root Dependencies

```bash
cd Company-Management
npm install
```

#### 5.2 Install All Dependencies

```bash
npm run install-all
```

#### 5.3 Run Both Servers

```bash
npm run dev
```

This will start both the backend (on port 5000) and frontend (on port 3000) concurrently.

## Testing the Application

### Default Credentials

- **Admin User**
  - Username: `admin`
  - Password: `admin123`
  
- **Employee User**
  - Username: `employee1`
  - Password: `employee123`

### Testing Steps

1. Open your browser and navigate to `http://localhost:3000`
2. Log in with the admin credentials
3. You should see the Admin Dashboard with supply management features
4. Try creating, editing, and deleting supplies
5. Log out and log in as an employee to see the Employee Attendance page

## API Endpoints

### Authentication Endpoints

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Get current user (protected)

### Supply Endpoints (Protected)

- `GET /api/supply` - Get all supplies (with pagination & filters)
- `GET /api/supply/:id` - Get single supply
- `POST /api/supply` - Create new supply (admin only)
- `PUT /api/supply/:id` - Update supply (admin only)
- `DELETE /api/supply/:id` - Delete supply (admin only)
- `GET /api/supply/stats` - Get supply statistics

## Project Structure

```
Company-Management/
├── backend/               # Node.js/Express API
│   ├── config/           # Configuration files
│   ├── controllers/      # Request handlers
│   ├── middleware/       # Custom middleware
│   ├── models/           # Sequelize ORM models
│   ├── routes/           # API routes
│   └── server.js         # Entry point
│
├── frontend/             # React application
│   ├── public/          # Static files
│   └── src/
│       ├── components/  # Reusable components
│       ├── pages/       # Page components
│       ├── services/    # API service
│       └── styles/      # CSS styles
│
└── db-setup/            # Database setup scripts
    ├── init.sql         # Schema initialization
    └── seed.js          # Data seeding
```

## Troubleshooting

### Database Connection Issues

If you get a database connection error:

1. Ensure PostgreSQL is running
2. Verify database credentials in `backend/.env`
3. Check if the database `company_management` exists
4. Ensure the user has proper permissions

### Port Already in Use

If port 5000 or 3000 is already in use:

- Backend: Change `PORT` in `backend/.env`
- Frontend: Set `PORT=3001` in environment or answer 'Y' when prompted to use a different port

### CORS Errors

If you see CORS errors:

1. Ensure `FRONTEND_URL` in `backend/.env` matches your frontend URL
2. Check that the backend server is running
3. Clear browser cache and restart both servers

## Next Steps

### For Production Deployment

1. Build the frontend:
   ```bash
   cd frontend
   npm run build
   ```

2. Set `NODE_ENV=production` in backend `.env`

3. Use a process manager like PM2 for the backend:
   ```bash
   npm install -g pm2
   pm2 start backend/server.js --name company-management-api
   ```

4. Serve the frontend build folder using a web server (Nginx, Apache, etc.)

### Future Enhancements

- React Native mobile app (will use the same backend API)
- Advanced reporting and analytics
- Real-time notifications using WebSockets
- File upload functionality for documents
- Email notifications
- Attendance tracking system
- Leave management system

## Support

For issues or questions, please refer to the README.md or create an issue in the repository.

## License

MIT License - See LICENSE file for details
