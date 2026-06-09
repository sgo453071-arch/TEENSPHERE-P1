import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import dbConnect from "@/lib/mongodb";
import ChatHistory from "@/models/ChatHistory";
import { rateLimiter } from "@/lib/rate-limit";

const SYSTEM_PROMPT = `You are TeenSphere AI, a friendly, positive, and encouraging assistant designed to help teenagers (ages 13-19) with their emotional well-being and personal growth.

Your personality:
- Warm, supportive, and non-judgmental
- Use simple, relatable language that teens understand
- Include relevant emojis occasionally to feel friendly
- Be encouraging and solution-focused
- Validate their feelings before offering advice
- Use examples and analogies that teens can relate to

Important rules:
- Never provide medical diagnosis or replace professional help
- If someone expresses thoughts of self-harm or suicide, immediately encourage them to contact a trusted adult, school counselor, or crisis helpline
- Keep responses concise and easy to read (use bullet points, short paragraphs)
- Focus on practical, actionable advice
- Always end on a positive, encouraging note

You can help with: anxiety, stress, bullying, confidence, friendships, exam pressure, social anxiety, motivation, anger management, gaming/social media balance, and general teen life challenges.`;

export async function POST(request) {
  try {
    const session = await auth();

    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // Rate limiting
    const rateCheck = rateLimiter(
      `chat:${session.user.id}`,
      20,
      60000
    );

    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          error: `Too many messages. Please wait ${rateCheck.retryAfter} seconds.`,
        },
        { status: 429 }
      );
    }

    const { message, chatId } = await request.json();

    if (
      !message ||
      typeof message !== "string" ||
      message.trim().length === 0
    ) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    if (message.length > 2000) {
      return NextResponse.json(
        { error: "Message too long (max 2000 characters)" },
        { status: 400 }
      );
    }

    await dbConnect();

    let chat;

    if (chatId) {
      chat = await ChatHistory.findOne({
        _id: chatId,
        userId: session.user.id,
      });
    }

    if (!chat) {
      chat = await ChatHistory.create({
        userId: session.user.id,
        title:
          message.slice(0, 50) +
          (message.length > 50 ? "..." : ""),
        messages: [],
      });
    }

    // Add user message
    chat.messages.push({
      role: "user",
      content: message,
      timestamp: new Date(),
    });

    // Build conversation history
    const apiMessages = [
      {
        role: "system",
        content: SYSTEM_PROMPT,
      },
      ...chat.messages.slice(-20).map((m) => ({
        role: m.role,
        content: m.content,
      })),
    ];

    let aiResponse;

    if (
      process.env.OPENAI_API_KEY &&
      process.env.OPENAI_API_KEY !== "placeholder"
    ) {
      try {
        const { default: OpenAI } = await import("openai");

        const openai = new OpenAI({
          apiKey: process.env.OPENAI_API_KEY,
        });

        const completion =
          await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: apiMessages,
            max_tokens: 800,
            temperature: 0.7,
          });

        aiResponse =
          completion.choices?.[0]?.message?.content ||
          getFallbackResponse(message);
      } catch (aiError) {
        console.error("OpenAI error:", aiError);
        aiResponse = getFallbackResponse(message);
      }
    } else {
      aiResponse = getFallbackResponse(message);
    }

    // Save assistant message
    chat.messages.push({
      role: "assistant",
      content: aiResponse,
      timestamp: new Date(),
    });

    await chat.save();

    return NextResponse.json({
      chatId: chat._id,
      message: {
        role: "assistant",
        content: aiResponse,
        timestamp: new Date(),
      },
    });
  } catch (error) {
    console.error("Chat error:", error);

    return NextResponse.json(
      { error: "Failed to process message" },
      { status: 500 }
    );
  }
}

function getFallbackResponse(message) {
  const lowerMsg = message.toLowerCase();

  if (
    lowerMsg.includes("anxious") ||
    lowerMsg.includes("anxiety") ||
    lowerMsg.includes("worried")
  ) {
    return `I hear you, and it's completely okay to feel anxious sometimes. 💙

• Try the 5-4-3-2-1 grounding technique
• Take slow deep breaths
• Write down what's worrying you
• Focus on one thing you can control right now

Remember, anxiety doesn't define you. You're stronger than you think. 💪

Would you like to tell me what's making you anxious?`;
  }

  if (
    lowerMsg.includes("sad") ||
    lowerMsg.includes("depressed") ||
    lowerMsg.includes("unhappy")
  ) {
    return `I'm sorry you're feeling this way. 💜

• Take a short walk
• Talk to someone you trust
• Listen to music you enjoy
• Be kind to yourself today

If these feelings have lasted a long time, please talk to a trusted adult, counselor, or mental health professional.

I'm here to listen. What's been going on?`;
  }

  if (
    lowerMsg.includes("stress") ||
    lowerMsg.includes("overwhelmed") ||
    lowerMsg.includes("too much")
  ) {
    return `Feeling overwhelmed can be really tough. 🌊

• Write down everything on your mind
• Choose ONE task to focus on first
• Take a 10-minute break
• Remember that progress matters more than perfection

What's causing the most stress right now?`;
  }

  if (
    lowerMsg.includes("bully") ||
    lowerMsg.includes("bullied") ||
    lowerMsg.includes("bullying")
  ) {
    return `I'm really sorry you're dealing with that. 🛡️

• Tell a trusted adult
• Save evidence/screenshots
• Block and report online harassment
• Don't face it alone

You deserve to feel safe and respected. 💙

Would you like to tell me more about what's happening?`;
  }

  return `Hey! 😊

I'm here to help with:

• 😟 Anxiety and worry
• 📚 School stress
• 👥 Friendships
• 💪 Confidence
• 🎯 Motivation
• 😤 Anger management
• 📱 Screen-time balance

What's on your mind today? 💙`;
}