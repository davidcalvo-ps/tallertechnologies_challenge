using EmployeeApi.Data;
using EmployeeApi.Middleware;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Configure Entity Framework
// Use SQL Server if connection string is provided, otherwise use In-Memory Database
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
if (!string.IsNullOrEmpty(connectionString) && connectionString.Contains("Server="))
{
    builder.Services.AddDbContext<EmployeeDbContext>(options =>
        options.UseSqlServer(connectionString));
}
else
{
    builder.Services.AddDbContext<EmployeeDbContext>(options =>
        options.UseInMemoryDatabase("EmployeeDB"));
}

// Configure CORS for React frontend
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp",
        policy =>
        {
            policy.WithOrigins("http://localhost:3000", "http://localhost:5173")
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});

var app = builder.Build();

// Configure the HTTP request pipeline
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("AllowReactApp");

// Custom token authentication middleware
app.UseMiddleware<TokenAuthenticationMiddleware>();

app.UseAuthorization();

app.MapControllers();

// Apply migrations and seed initial data
using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<EmployeeDbContext>();
    var logger = scope.ServiceProvider.GetRequiredService<ILogger<Program>>();
    
    try
    {
        // Apply pending migrations (for SQL Server)
        if (context.Database.IsSqlServer())
        {
            logger.LogInformation("Applying database migrations...");
            context.Database.Migrate();
        }
        
        SeedData(context);
    }
    catch (Exception ex)
    {
        logger.LogError(ex, "An error occurred while migrating or seeding the database.");
        throw;
    }
}

app.Run();

void SeedData(EmployeeDbContext context)
{
    if (!context.Employees.Any())
    {
        context.Employees.AddRange(
            new EmployeeApi.Models.Employee
            {
                FirstName = "John",
                LastName = "Doe",
                Email = "john.doe@company.com",
                Position = "Software Engineer"
            },
            new EmployeeApi.Models.Employee
            {
                FirstName = "Jane",
                LastName = "Smith",
                Email = "jane.smith@company.com",
                Position = "Product Manager"
            },
            new EmployeeApi.Models.Employee
            {
                FirstName = "Michael",
                LastName = "Johnson",
                Email = "michael.johnson@company.com",
                Position = "DevOps Engineer"
            }
        );
        context.SaveChanges();
    }
}

