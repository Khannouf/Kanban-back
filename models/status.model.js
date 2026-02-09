const mongoose = require("mongoose");

const statusSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Status name is required"],
      unique: true,
      trim: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User is required"],
    },
    color: {
      type: String,
      default: "#64748b",
    },
    order: {
      type: Number,
      default: 0,
    },
    isDefault: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

const Status = mongoose.model("Status", statusSchema);

module.exports = Status;
