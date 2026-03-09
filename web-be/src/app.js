const express = require("express");
require("./config/database");

const app = express();
const PORT = 3000;

const healthRoutes = require("./routes/healthRoutes");

app.use("/api", healthRoutes);

app.get("/", (req, res) => {
	res.send("Backend server is running");
});

app.listen(PORT, () => {
	console.log(`Server running on port ${PORT}`);
});
