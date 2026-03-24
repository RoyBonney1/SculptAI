import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";
import User from "../../../models/user";
import Workout from "../../../models/workout";
import dbConnect from "../../../lib/database";

const ai = new GoogleGenAI({});

const prompt = `Based on the conversation history provided, extract all relevant information and return exactly one JSON object in this format with no extra text, no markdown, and no code blocks:

{
  "user": {
    "name": "",
  },
  "workouts": [
    {
      "day": "",
      "focus": "",
      "exercises": [
        {
          "name": "",
          "sets": 0,
          "reps": "",
          "weight": 0,
          "notes": ""
        }
      ]
    }
  ]
}

Extract the confirmed workout plan that the user approved during the conversation. Each training day should be a separate object in the workouts array. Weight should default to 0 for all exercises. Return only the JSON object, nothing else.`;

export async function POST(req: NextRequest) {
  const { conversationHistory, id } = await req.json();
  const contents = `${prompt}\n\nConversation history:\n${JSON.stringify(conversationHistory)}`;

  const interaction = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents,
    config: {
      responseMimeType: "application/json",
    },
  });

  if (!interaction.text || interaction.text.length === 0) {
    return NextResponse.json(
      { error: "No response from Gemini" },
      { status: 500 },
    );
  }

  const parsed = JSON.parse(interaction.text);

  console.log("Connecting to MongoDB...");
  await dbConnect();
  console.log("Connected!");

  await User.create({
    name: parsed.user.name,
    clerkId: id,
  });

  for (const workout of parsed.workouts) {
    await Workout.create({
      clerkId: id,
      day: workout.day,
      focus: workout.focus,
      exercises: workout.exercises,
    });
  }

  return NextResponse.json({ success: true });
}
