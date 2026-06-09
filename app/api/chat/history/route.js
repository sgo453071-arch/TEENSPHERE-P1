import { NextResponse } from "next/server";
import { getAuthSession } from "@/lib/auth";
import dbConnect from "@/lib/mongodb";
import ChatHistory from "@/models/ChatHistory";

export async function GET() {
  try {
    const session = await getAuthSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    const chats = await ChatHistory.find({ userId: session.user.id })
      .sort({ updatedAt: -1 })
      .select("title messages updatedAt createdAt")
      .limit(50);

    const chatList = chats.map((chat) => ({
      id: chat._id,
      title: chat.title,
      lastMessage:
        chat.messages.length > 0
          ? chat.messages[chat.messages.length - 1].content.slice(0, 80)
          : "",
      messageCount: chat.messages.length,
      updatedAt: chat.updatedAt,
    }));

    return NextResponse.json({ chats: chatList });
  } catch (error) {
    console.error("Chat history error:", error);
    return NextResponse.json(
      { error: "Failed to fetch chat history" },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
    const session = await getAuthSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { chatId } = await request.json();

    await dbConnect();

    await ChatHistory.findOneAndDelete({
      _id: chatId,
      userId: session.user.id,
    });

    return NextResponse.json({ message: "Chat deleted" });
  } catch (error) {
    console.error("Chat delete error:", error);
    return NextResponse.json(
      { error: "Failed to delete chat" },
      { status: 500 }
    );
  }
}
