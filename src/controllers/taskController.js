const Task = require('../models/Task'); 

// 1. GET ALL TASKS
exports.getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({ userId: req.user?._id }); 
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: "Tasks fetch nahi ho paye", error: error.message });
    }
};

// 2. CREATE NEW TASK
exports.createTask = async (req, res) => {
    try {
        const { title } = req.body;
        if (!title) {
            return res.status(400).json({ message: "Task title zaroori hai!" });
        }

        const newTask = new Task({
            title,
            userId: req.user?._id 
        });

        await newTask.save();
        res.status(201).json(newTask);
    } catch (error) {
        res.status(500).json({ message: "Task save nahi ho paya", error: error.message });
    }
};

// 3. DELETE TASK
exports.deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        await Task.findByIdAndDelete(id);
        res.status(200).json({ message: "Task successfully deleted" });
    } catch (error) {
        res.status(500).json({ message: "Task delete nahi ho paya", error: error.message });
    }
};