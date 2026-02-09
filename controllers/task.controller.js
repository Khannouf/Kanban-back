const Task = require("../models/task.model");

exports.createTask = async (req, res) => {
  try {
    const userId = req.user.userId;
    const task = await Task.create({
      ...req.body,
      userId: userId,
    })
    return res.status(201).json({ type: "success", data: task });
    
  } catch (error) {
    return res.status(500).json({ type:"fail", message: error.message})
    
  }
}

exports.getTasks = async (req, res) => {
  try {
    const userId = req.user.userId;
    const tasks = await Task.find({ userId: userId });
    return res.status(200).json({ type: "success", data: tasks });
  } catch (error) {
    return res.status(500).json({ type:"fail", message: error.message})
  }
}

exports.getTasksByStatus = async (req, res) => {
  try {
    const userId = req.user.userId;
    const statusId = req.params.statusId;
    const tasks = await Task.find({ userId: userId, statusId: statusId });
    return res.status(200).json({ type: "success", data: tasks });
  } catch (error) {
    return res.status(500).json({ type:"fail", message: error.message})
  }
}

exports.updateTasks = async (req, res) => {
  try {
    const userId = req.user.userId;
    const taskId = req.params.id;
    const updateTask = await Task.findOneAndUpdate(
      { _id: taskId, userId: userId },
      {...req.body },
      { new: true }
    )
    return res.status(200).json({ type: "success", data: updateTask });
  } catch (error) {
    return res.status(500).json({ type: "fail", message: error.message})
  }
}

exports.deleteTask = async (req, res) => {
  try {
    const userId = req.user.userId;
    const taskId = req.params.id;
    const deleteTask = await Task.findOneAndDelete(
      { _id: taskId, userId: userId }
    )
    return res.status(200).json({ type:"success", data: deleteTask})
  } catch (error) {
    return res.status(500).json({ type: "fail", message: error.message})
  }
}