namespace EmployeeApi.Middleware;

/// <summary>
/// Simple token-based authentication middleware
/// In production, this would be replaced with Azure AD or a proper authentication system
/// </summary>
public class TokenAuthenticationMiddleware
{
    private readonly RequestDelegate _next;
    private const string TOKEN_HEADER = "Authorization";
    private const string VALID_TOKEN = "Bearer my-secure-token-12345";

    public TokenAuthenticationMiddleware(RequestDelegate next)
    {
        _next = next;
    }

    public async Task InvokeAsync(HttpContext context)
    {
        // Allow Swagger and health check endpoints without authentication
        if (context.Request.Path.StartsWithSegments("/swagger") ||
            context.Request.Path.StartsWithSegments("/health"))
        {
            await _next(context);
            return;
        }

        // Check for Authorization header
        if (!context.Request.Headers.TryGetValue(TOKEN_HEADER, out var tokenHeader))
        {
            context.Response.StatusCode = 401;
            await context.Response.WriteAsJsonAsync(new { message = "Authorization header is missing" });
            return;
        }

        // Validate token
        if (tokenHeader != VALID_TOKEN)
        {
            context.Response.StatusCode = 401;
            await context.Response.WriteAsJsonAsync(new { message = "Invalid or expired token" });
            return;
        }

        await _next(context);
    }
}

