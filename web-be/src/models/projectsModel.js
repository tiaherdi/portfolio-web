const db = require("../config/database");

// create table if it does not exist
db.run(`
	CREATE TABLE IF NOT EXISTS projects (
		id INTEGER PRIMARY KEY AUTOINCREMENT,
		title TEXT NOT NULL,
		description TEXT,
		github_link TEXT,
		created_at DATETIME DEFAULT CURRENT_TIMESTAMP
	)
`);


// get all projects
const getAllProjects = (callback) => {
	db.all("SELECT * FROM projects", [], (err, rows) => {
		callback(err, rows);
	});
};

module.exports = {
	getAllProjects
};
