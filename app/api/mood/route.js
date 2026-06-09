import { NextResponse } from "next/server";
import { getAuthSession } from "@/lib/auth";
import dbConnect from "@/lib/mongodb";
import MoodLog from "@/models/MoodLog";
import { z } from "zod";

const moodSchema = z.object({
  mood: z.enum(["happy", "good", "okay", "sad", "very-sad"]),
  note: z.string().max(500).optional().default(""),
  date: z.string().optional(),
});

export async function GET(request) {
  try {
    const session = await getAuthSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    const { searchParams } = new URL(request.url);
    const period = searchParams.get("period") || "month";
    const now = new Date();
    let startDate;

    switch (period) {
      case "week":
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case "month":
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
      case "year":
        startDate = new Date(now.getFullYear(), 0, 1);
        break;
      default:
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
    }

    const logs = await MoodLog.find({
      userId: session.user.id,
      date: { $gte: startDate },
    }).sort({ date: -1 });

    // Calculate streak
    const allLogs = await MoodLog.find({ userId: session.user.id }).sort({
      date: -1,
    });

    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < 365; i++) {
      const checkDate = new Date(today.getTime() - i * 24 * 60 * 60 * 1000);
      checkDate.setHours(0, 0, 0, 0);
      const hasLog = allLogs.some((log) => {
        const logDate = new Date(log.date);
        logDate.setHours(0, 0, 0, 0);
        return logDate.getTime() === checkDate.getTime();
      });
      if (hasLog) {
        streak++;
      } else if (i > 0) {
        break;
      }
    }

    // Mood distribution
    const distribution = {
      happy: 0,
      good: 0,
      okay: 0,
      sad: 0,
      "very-sad": 0,
    };
    logs.forEach((log) => {
      distribution[log.mood]++;
    });

    return NextResponse.json({
      logs,
      streak,
      distribution,
      totalEntries: allLogs.length,
    });
  } catch (error) {
    console.error("Mood GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch mood data" },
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
    const validation = moodSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.errors[0].message },
        { status: 400 }
      );
    }

    await dbConnect();

    const { mood, note } = validation.data;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000);

    // Check if already logged today
    const existingLog = await MoodLog.findOne({
      userId: session.user.id,
      date: { $gte: today, $lt: tomorrow },
    });

    if (existingLog) {
      existingLog.mood = mood;
      existingLog.note = note;
      await existingLog.save();
      return NextResponse.json({ log: existingLog, updated: true });
    }

    const log = await MoodLog.create({
      userId: session.user.id,
      mood,
      note,
      date: new Date(),
    });

    return NextResponse.json({ log, created: true }, { status: 201 });
  } catch (error) {
    console.error("Mood POST error:", error);
    return NextResponse.json(
      { error: "Failed to save mood" },
      { status: 500 }
    );
  }
}
