import { NextResponse } from "next/server";
import { getAuthSession } from "@/lib/auth";
import dbConnect from "@/lib/mongodb";
import Post from "@/models/Post";
import User from "@/models/User";
import { z } from "zod";
import { sanitizeInput } from "@/lib/sanitize";

const postSchema = z.object({
  title: z.string().min(3).max(150),
  content: z.string().min(10).max(5000),
  tags: z.array(z.string().max(30)).max(5).optional().default([]),
});

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const tag = searchParams.get("tag");
    const sort = searchParams.get("sort") || "recent";
    const skip = (page - 1) * limit;

    await dbConnect();

    const filter = { isHidden: false };
    if (tag) filter.tags = tag;

    let sortQuery = { createdAt: -1 };
    if (sort === "popular") {
      sortQuery = { likes: -1, createdAt: -1 };
    }

    const [posts, total] = await Promise.all([
      Post.find(filter)
        .populate("userId", "name image")
        .sort(sortQuery)
        .skip(skip)
        .limit(limit),
      Post.countDocuments(filter),
    ]);

    return NextResponse.json({
      posts,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Posts GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch posts" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const session = await getAuthSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const validation = postSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.errors[0].message },
        { status: 400 }
      );
    }

    await dbConnect();

    const { title, content, tags } = validation.data;

    const post = await Post.create({
      userId: session.user.id,
      title: sanitizeInput(title),
      content: sanitizeInput(content),
      tags: tags.map((t) => t.toLowerCase().trim()),
    });

    const populatedPost = await Post.findById(post._id).populate(
      "userId",
      "name image"
    );

    return NextResponse.json({ post: populatedPost }, { status: 201 });
  } catch (error) {
    console.error("Posts POST error:", error);
    return NextResponse.json(
      { error: "Failed to create post" },
      { status: 500 }
    );
  }
}
