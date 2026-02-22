var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.UseStaticFiles();

app.MapGet("/api/movie", async (string title) =>
{
    var key = builder.Configuration["Omdb:ApiKey"];
    var http = new HttpClient();

    var url = $"https://www.omdbapi.com/?apikey={key}&t={Uri.EscapeDataString(title)}";
    var json = await http.GetStringAsync(url);

    return Results.Text(json, "application/json; charset=utf-8");
});

app.MapFallbackToFile("index.html");
app.Run();