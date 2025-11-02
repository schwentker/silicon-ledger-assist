using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using SiliconLedgerAssist.Services;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.  Controllers expose the REST API
// endpoints.  Singleton lifetimes are used for the service classes
// because the stubs do not maintain state; switch to scoped if you
// introduce per-request dependencies.
builder.Services.AddControllers();
builder.Services.AddSingleton<OpenAIService>();
builder.Services.AddSingleton<SearchService>();
builder.Services.AddSingleton<TicketService>();

// Register Swagger/OpenAPI generation so developers can explore the
// endpoints when running the API locally.
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Configure the HTTP request pipeline.  Swagger is only enabled in
// development environments by default.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();
app.Run();