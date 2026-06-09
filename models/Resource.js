import mongoose from "mongoose";

const ResourceSchema = new mongoose.Schema(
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
    excerpt: {
      type: String,
      required: true,
      maxlength: 300,
    },
    content: {
      type: String,
      required: [true, "Content is required"],
    },
    category: {
      type: String,
      required: true,
      enum: [
        "stress-management",
        "study-habits",
        "confidence",
        "friendships",
        "digital-wellness",
        "exam-prep",
        "mental-health",
        "self-care",
        "communication",
        "motivation",
      ],
    },
    readingTime: {
      type: String,
      default: "5 min read",
    },
    tags: [
      {
        type: String,
        trim: true,
        lowercase: true,
      },
    ],
    relatedSlugs: [
      {
        type: String,
      },
    ],
    author: {
      type: String,
      default: "TeenSphere Team",
    },
    icon: {
      type: String,
      default: "BookOpen",
    },
    featured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Resource ||
  mongoose.model("Resource", ResourceSchema);
