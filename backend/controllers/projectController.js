const Project = require('../models/Project');

// @desc    Get all projects
// @route   GET /api/projects
// @access  Private
const getProjects = async (req, res) => {
  try {
    // If Member, they might only see projects where they have tasks.
    // For simplicity of Team Task Manager, everyone can see the projects 
    // or we can filter by user. Let's return all projects, or if we want strict access control:
    // const projects = req.user.role === 'Admin' ? await Project.find() : ...
    // Let's allow everyone to see projects.
    const projects = await Project.find().populate('createdBy', 'name email');
    res.json(projects);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Create a project
// @route   POST /api/projects
// @access  Private/Admin
const createProject = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name || !description) {
      return res.status(400).json({ message: 'Please add name and description' });
    }

    const project = await Project.create({
      name,
      description,
      createdBy: req.user.id,
    });

    res.status(201).json(project);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  getProjects,
  createProject,
};
