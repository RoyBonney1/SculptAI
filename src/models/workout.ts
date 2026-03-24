import mongoose from "mongoose";

const { Schema } = mongoose;

const exerciseSchema = new Schema({
  name: { type: String, required: true },
  reps: { type: String, required: true },
  sets: { type: Number, required: true },
  weight: { type: Number, default: 0 },

  notes: String,
});

const WorkoutSchema = new Schema(
  {
    clerkId: { type: String, required: true },
    day: { type: String }, // "Monday", "Day 1"
    focus: { type: String }, // "Chest & Triceps", "Cardio"
    exercises: [exerciseSchema],
    completed: { type: Boolean, default: false },
    completedAt: { type: Date },
  },
  { timestamps: true },
);

export default mongoose.models.workout ||
  mongoose.model("workout", WorkoutSchema);
