# Quick Reference Guide

## Quick Start Commands

### First Time Setup
```bash
# 1. Create PostgreSQL database
createdb company_management

# 2. Initialize database schema
psql -U postgres -d company_management -f db-setup/init.sql

# 3. Install all dependencies
npm run install-all

# 4. Seed database with initial data
cd db-setup
npm install
npm run seed
cd ..

# 5. Setup backend environment
cd backend
copy .env.example .env
# Edit .env with your database credentials
cd ..

# 6. Start both servers
npm run dev
```

### Daily Development
```bash
# Start both frontend and backend
npm run dev

# Or start them separately:
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
cd frontend && npm start
```

## Default Credentials

| Role | Username | Password |
|------|----------|----------|
| Admin | admin | admin123 |
| Employee | employee1 | employee123 |
| Employee | employee2 | employee123 |

## API Endpoints Quick Reference

### Authentication
```
POST   /api/auth/register       - Register new user
POST   /api/auth/login          - Login
POST   /api/auth/logout         - Logout (requires token)
GET    /api/auth/me             - Get current user (requires token)
```

### Supplies (All require authentication)
```
GET    /api/supply              - List all supplies (paginated)
GET    /api/supply/:id          - Get supply by ID
POST   /api/supply              - Create supply (admin only)
PUT    /api/supply/:id          - Update supply (admin only)
DELETE /api/supply/:id          - Delete supply (admin only)
GET    /api/supply/stats        - Get supply statistics
```

### Query Parameters for GET /api/supply
```
?page=1              - Page number
?limit=10            - Items per page
?status=available    - Filter by status
?category=Stationery - Filter by category
?search=paper        - Search by item name
```

## Environment Variables

### Backend (.env)
```env
PORT=5000                              # Server port
NODE_ENV=development                   # Environment
DB_HOST=localhost                      # Database host
DB_PORT=5432                          # Database port
DB_NAME=company_management            # Database name
DB_USER=postgres                      # Database user
DB_PASSWORD=your_password             # Database password
JWT_SECRET=your_secret_key            # JWT secret
JWT_EXPIRE=7d                         # Token expiration
FRONTEND_URL=http://localhost:3000    # CORS origin
```

## Common Tasks

### Reset Database
```bash
# Re-run the schema
psql -U postgres -d company_management -f db-setup/init.sql

# Re-seed data
cd db-setup
npm run seed
```

### Create New User (via API)
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "newuser",
    "email": "newuser@company.com",
    "password": "password123",
    "role": "employee",
    "firstName": "New",
    "lastName": "User"
  }'
```

### Login and Get Token
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "admin123"
  }'
```

### Get Supplies with Token
```bash
curl -X GET http://localhost:5000/api/supply \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Project Structure Overview

```
Company-Management/
├── backend/          → Express API (Port 5000)
├── frontend/         → React App (Port 3000)
└── db-setup/         → Database scripts
```

## Troubleshooting

### Database Connection Failed
1. Check if PostgreSQL is running
2. Verify credentials in `backend/.env`
3. Ensure database exists: `psql -l`

### Port Already in Use
```bash
# Find process using port 5000 (Windows)
netstat -ano | findstr :5000

# Kill process (replace PID)
taskkill /PID <PID> /F
```

### JWT Token Invalid
- Token might be expired (default 7 days)
- Log out and log back in to get a new token

### CORS Errors
- Ensure backend is running
- Check `FRONTEND_URL` in `backend/.env`
- Clear browser cache

## Useful npm Scripts

### Root Level
```bash
npm run install-all   # Install all dependencies
npm run backend       # Start backend only
npm run frontend      # Start frontend only
npm run dev          # Start both servers
npm run build        # Build frontend for production
```

### Backend
```bash
npm start            # Start server (production)
npm run dev         # Start with nodemon (development)
```

### Frontend
```bash
npm start           # Start development server
npm run build       # Build for production
npm test           # Run tests
```

### Database Setup
```bash
npm run seed        # Run seed script
```

## Production Deployment Checklist

- [ ] Set `NODE_ENV=production` in backend `.env`
- [ ] Change `JWT_SECRET` to a secure random string
- [ ] Update database credentials
- [ ] Build frontend: `npm run build`
- [ ] Configure production database (not SQLite)
- [ ] Set up reverse proxy (Nginx/Apache)
- [ ] Enable HTTPS
- [ ] Configure CORS for production domain
- [ ] Set up process manager (PM2)
- [ ] Configure environment variables on server
- [ ] Set up database backups

## Adding New Features

### Add New Model
1. Create model in `backend/models/`
2. Import in `backend/models/index.js`
3. Define associations if needed
4. Update `db-setup/init.sql`
5. Run database migration

### Add New API Endpoint
1. Create controller in `backend/controllers/`
2. Create route in `backend/routes/`
3. Import route in `backend/server.js`
4. Add corresponding frontend service call

### Add New React Page
1. Create page component in `frontend/src/pages/`
2. Add route in `frontend/src/App.js`
3. Add navigation if needed

## Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [Sequelize Documentation](https://sequelize.org/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [JWT.io](https://jwt.io/)
