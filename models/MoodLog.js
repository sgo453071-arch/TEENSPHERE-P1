import mongoose from "mongoose";

const MoodLogSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    mood: {
      type: String,
      enum: ["happy", "good", "okay", "sad", "very-sad"],
      required: [true, "Mood is required"],
    },
    note: {
      type: String,
      maxlength: [500, "Note must be less than 500 characters"],
      default: "",
    },
    date: {
      type: Date,
      required: true,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index to ensure one mood per user per day
MoodLogSchema.index({ userId: 1, date: 1 });

export default mongoose.models.MoodLog ||
  mongoose.model("MoodLog", MoodLogSchema);
