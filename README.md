# Employee Management System

A modern full-stack application for managing employee records, built with ASP.NET Core and React with TypeScript.

## Features

- RESTful API with CRUD operations
- Entity Framework Core (In-Memory or SQL Server with Docker)
- Token-based authentication
- React + TypeScript frontend
- Real-time form validation
- Responsive design

## Prerequisites

- .NET 8.0 SDK
- Node.js 18+
- Docker Desktop (optional - for SQL Server)

## Quick Start

### Option 1: In-Memory Database (Fastest)

```bash
# Terminal 1 - Backend
cd backend/EmployeeApi
dotnet restore
dotnet run
# Access: http://localhost:5000
# Swagger: http://localhost:5000/swagger

# Terminal 2 - Frontend
cd frontend
npm install
npm run dev
# Access: http://localhost:3000
```

### Option 2: With SQL Server (Docker)

```bash
# 1. Start SQL Server
docker-compose up -d

# 2. Create and apply migrations
cd backend/EmployeeApi
dotnet ef migrations add InitialCreate
dotnet ef database update

# 3. Run backend
dotnet run

# 4. Run frontend (in new terminal)
cd frontend
npm install
npm run dev
```

## Authentication

All API requests require an `Authorization` header:

```
Authorization: Bearer my-secure-token-12345
```

**Implementation:**
- Backend: `backend/EmployeeApi/Middleware/TokenAuthenticationMiddleware.cs`
- Frontend: `frontend/src/services/employeeService.ts` (auto-includes token)

⚠️ **Note**: This is simplified for demo purposes. Use OAuth 2.0 or JWT for production.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/employees` | Get all employees |
| GET | `/api/employees/{id}` | Get employee by ID |
| POST | `/api/employees` | Create new employee |
| PUT | `/api/employees/{id}` | Update employee |
| DELETE | `/api/employees/{id}` | Delete employee |

### Example Request

```bash
curl -X POST "http://localhost:5000/api/employees" \
  -H "Authorization: Bearer my-secure-token-12345" \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Jane",
    "lastName": "Smith",
    "email": "jane.smith@company.com",
    "position": "Product Designer"
  }'
```

## Project Structure

```
├── backend/EmployeeApi/
│   ├── Controllers/          # API endpoints
│   ├── Data/                 # EF Core DbContext
│   ├── Middleware/           # Authentication
│   ├── Models/               # Data models
│   └── Program.cs            # Entry point
│
├── frontend/src/
│   ├── components/           # React components
│   ├── services/             # API client
│   ├── types/                # TypeScript types
│   └── App.tsx               # Main component
│
└── docker-compose.yml        # SQL Server setup
```

## Database Configuration

### Switch Between In-Memory and SQL Server

Edit `backend/EmployeeApi/appsettings.Development.json`:

**For In-Memory:**
```json
{
  "ConnectionStrings": {
    "DefaultConnection": ""
  }
}
```

**For SQL Server:**
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost,1433;Database=EmployeeDB;User Id=sa;Password=YourStrong@Passw0rd;TrustServerCertificate=True;MultipleActiveResultSets=true"
  }
}
```

### SQL Server Credentials (Docker)

- Server: `localhost,1433`
- User: `sa`
- Password: `YourStrong@Passw0rd`
- Database: `EmployeeDB`

## Tech Stack

**Backend:**
- ASP.NET Core 8.0
- Entity Framework Core 8.0
- SQL Server 2022 / In-Memory Database

**Frontend:**
- React 18.2
- TypeScript 5.2
- Vite 5.0

## Sample Data

The app includes 3 pre-loaded employees:
- John Doe - Software Engineer
- Jane Smith - Product Manager
- Michael Johnson - DevOps Engineer

## Common Issues

### EF Core Migrations Error
If migrations fail, ensure `Microsoft.EntityFrameworkCore.Design` is installed:
```bash
dotnet add package Microsoft.EntityFrameworkCore.Design
dotnet restore
```

### Port Already in Use
- Backend (5000): Change port in `Properties/launchSettings.json`
- Frontend (3000): Change port in `vite.config.ts`
- SQL Server (1433): Change port in `docker-compose.yml`

### Docker Not Running
Start Docker Desktop before running `docker-compose up -d`

## Production Deployment

**Security Considerations:**
- Replace token authentication with OAuth 2.0 or JWT
- Use HTTPS everywhere
- Store secrets in Azure Key Vault
- Use Azure SQL Database instead of Docker
- Implement rate limiting
- Enable logging and monitoring

## License

MIT License - Open source project for educational purposes.

---

**Development Time**: ~30 minutes for a senior developer  
**Skills Demonstrated**: Full-stack development, RESTful API design, React/TypeScript, EF Core, Docker
