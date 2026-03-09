const express = require("express");
require("./config/database");

const app = express();
const PORT = 3000;

const healthRoutes = require("./routes/healthRoutes");
const projectsRoutes = require("./routes/projectsRoutes");

app.use("/api", healthRoutes);
app.use("/api", projectsRoutes);

app.get("/", (req, res) => {
	res.send("Backend server is running");
});

app.listen(PORT, () => {
	console.log(`Server running on port ${PORT}`);
});
