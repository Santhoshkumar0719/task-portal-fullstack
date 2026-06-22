const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      minlength: [20, "Description must be at least 20 characters long"],
    },
    status: {
      type: String,
      enum: ["Pending", "In Progress", "Completed"],
      default: "Pending",
    },
  },
  {
    // Adds createdAt and updatedAt automatically.
    // createdAt satisfies the "Created Date" field from the spec.
    timestamps: true,
  }
);

module.exports = mongoose.model("Task", TaskSchema);
