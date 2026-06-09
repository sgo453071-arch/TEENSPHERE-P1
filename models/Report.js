import mongoose from "mongoose";

const ReportSchema = new mongoose.Schema(
  {
    reporterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    targetId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
    targetType: {
      type: String,
      enum: ["post", "comment", "user"],
      required: true,
    },
    reason: {
      type: String,
      required: [true, "Reason is required"],
      enum: [
        "harassment",
        "spam",
        "inappropriate",
        "self-harm",
        "misinformation",
        "other",
      ],
    },
    description: {
      type: String,
      maxlength: [500, "Description must be less than 500 characters"],
      default: "",
    },
    status: {
      type: String,
      enum: ["pending", "resolved", "dismissed"],
      default: "pending",
    },
    resolvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    resolvedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

ReportSchema.index({ status: 1, createdAt: -1 });

export default mongoose.models.Report ||
  mongoose.model("Report", ReportSchema);
