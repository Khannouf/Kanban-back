const mongoose = require("mongoose");

const taskSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Enter a Product Name"],
    },
    description: {
      type: String,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User is required"],
    },
    statusId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Status",
      required: false,
      default: null,
      index: true,
    },
    order: {
      type: Number,
      default: 0,
    },
    priority: {
      type: String,
      enum: ["faible", "modérée", "élevée", "urgent"],
      default: "modérée",
    },
    tags: {
      type: [String],
      default: [],
    },
    dueDate: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
);

const Task = mongoose.model("Task", taskSchema);

module.exports = Task;