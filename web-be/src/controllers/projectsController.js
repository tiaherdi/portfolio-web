const projectsModel = require("../models/projectsModel");

const getProjects = (req, res) => {
        projectsModel.getAllProjects((err, data) => {
                if (err) {
                        return res.status(500).json({ error: err.message });
                }

                res.json(data);
        });
};

module.exports = {
        getProjects
};


