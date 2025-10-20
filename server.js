const express = require("express");
const path = require("path");
const app = express();
const port = 3000;

// Middleware to serve static files (CSS, images)
app.use(express.static("public"));

// Custom middleware to check working hours
const checkWorkingHours = (req, res, next) => {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const hour = now.getHours();

  console.log(`Checking time: Day ${day}, Hour ${hour}`); // For debugging

  // Check if it's Monday to Friday (1-5) and between 9-17
  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
    next(); // Continue to the route
  } else {
    res.send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Outside Working Hours</title>
                <link rel="stylesheet" href="/css/style.css">
            </head>
            <body>
                <div class="container">
                    <div class="hero">
                        <h1>🚫 We're Currently Closed</h1>
                        <p>Our website is only available during working hours:</p>
                        <p><strong>Monday - Friday, 9:00 AM - 5:00 PM</strong></p>
                        <p>Please come back during business hours to access our services.</p>
                        <p>Current time: ${now.toString()}</p>
                    </div>
                </div>
            </body>
            </html>
        `);
  }
};

// Apply the middleware to all routes
app.use(checkWorkingHours);

// Routes
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "home.html"));
});

app.get("/services", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "services.html"));
});

app.get("/contact", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "contact.html"));
});

// Start the server
app.listen(port, () => {
  console.log(`✅ Server running at http://localhost:${port}`);
  console.log("📅 Website is only available Monday-Friday, 9AM-5PM");
  console.log("⏰ Current server time:", new Date().toString());
});
