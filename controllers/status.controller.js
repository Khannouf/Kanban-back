const Status = require("../models/status.model");

exports.createStatus = async (req, res) => {
  try {
    const userId = req.user.userId;
    const status = await Status.create({
      ...req.body,
      userId: userId,
    })
    return res.status(201).json({ type: "success", data: status });
  } catch (error) {
    return res.status(500).json({ type:"fail", message: error.message})
  }
}

exports.getStatus = async (req, res) => {
  try {
    const userId = req.user.userId;
    const status = await Status.find({ userId: userId });
    return res.status(201).json({ type: "success", data: status });
  } catch (error) {
    return res.status(500).json({ type:"fail", message: error.message})
  }
}

exports.updateStatus = async (req, res) => {
  try {
    const userId = req.user.userId;
    const statusId = req.params.id;
    const updatedStatus = await Status.findOneAndUpdate(
      { _id: statusId, userId: userId },
      { ...req.body },
      { new: true }
    );
    if (!updatedStatus) {
      return res.status(404).json({ type: "fail", message: "Status not found" });
    }
    return res.status(200).json({ type: "success", data: updatedStatus });
  } catch (error) {
    return res.status(500).json({ type:"fail", message: error.message})
  }
}

exports.deleteStatus = async (req, res) => {
  try {
    const userId = req.user.userId;
    const statusId = req.params.id;
    const deleteStatus = await Status.findOneAndDelete(
      { _id: statusId, userId: userId }
    )
    return res.status(200).json({ type:"success", data: deleteStatus})
  } catch (error) {
    return res.status(500).json({ type: "fail", message: error.message})
  }
}