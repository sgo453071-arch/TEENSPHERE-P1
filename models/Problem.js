import mongoose from "mongoose";

const ProblemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    icon: {
      type: String,
      default: "Heart",
    },
    color: {
      type: String,
      default: "#6C63FF",
    },
    shortDescription: {
      type: String,
      required: true,
      maxlength: 200,
    },
    overview: {
      type: String,
      required: [true, "Overview is required"],
    },
    commonSigns: [
      {
        type: String,
      },
    ],
    quickHelpTips: [
      {
        title: String,
        description: String,
      },
    ],
    dailyHabits: [
      {
        type: String,
      },
    ],
    articles: [
      {
        title: String,
        slug: String,
      },
    ],
    category: {
      type: String,
      required: true,
      enum: [
        "emotional",
        "social",
        "academic",
        "behavioral",
        "digital",
        "personal-growth",
      ],
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Problem ||
  mongoose.model("Problem", ProblemSchema);
