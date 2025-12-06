import mongoose from "mongoose";

const suggestionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    message: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      enum: [
        "feature-request",
        "bug-report",
        "improvement",
        "general",
        "recipe-suggestion",
      ],
      default: "general",
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high", "urgent"],
      default: "medium",
    },
    status: {
      type: String,
      enum: ["pending", "under-review", "in-progress", "resolved", "rejected"],
      default: "pending",
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false, // Allow anonymous suggestions
    },
    userEmail: {
      type: String,
      trim: true,
    },
    userName: {
      type: String,
      trim: true,
    },
    adminNotes: {
      type: String,
      trim: true,
    },
    isAnonymous: {
      type: Boolean,
      default: false,
    },
    attachments: [String],
    tags: [String],
    votes: {
      up: { type: Number, default: 0 },
      down: { type: Number, default: 0 },
    },
    resolvedAt: {
      type: Date,
    },
    resolvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

// Index for better query performance
suggestionSchema.index({ status: 1, createdAt: -1 });
suggestionSchema.index({ category: 1, priority: 1 });
suggestionSchema.index({ user: 1 });

const Suggestion = mongoose.model("Suggestion", suggestionSchema);
export default Suggestion;
