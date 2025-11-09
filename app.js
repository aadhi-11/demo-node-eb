const express = require("express");
const app = express();

// Elastic Beanstalk requires your app to listen on the provided PORT
const PORT = process.env.PORT || 8080;

app.get("/", (req, res) => {
  res.send("✅ Hello from Elastic Beanstalk Node.js App!");
});

app.get("/health", (req, res) => {
  res.json({ status: "ok", time: new Date() });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
