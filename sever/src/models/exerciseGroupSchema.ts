import mongoose, { Schema, Document } from "mongoose";

// Kiểu dữ liệu cho câu hỏi
export interface Question {
  id_q: string;
  text: string;
  choices: string[];
  answerIndex: number;
  hint?: string;
  passage?: string;
  prompt?: string;
};

// Kiểu dữ liệu cho nhóm bài tập
export interface ExerciseGroup extends Document {
  title: string;
  level: "basic" | "intermediate" | "advanced";
  desc: string;
  progress?: number;
  // category indicates the exercise type
  category: "vocabulary" | "grammar" | "reading" | "listening" | "writing";
  questions: Question[];
  createdAt?: Date;
  updatedAt?: Date;
};

// Schema cho Question (mảng con trong ExerciseGroup)
const QuestionSchema = new Schema<Question>(
  {
    id_q: { type: String, required: true },
    text: { type: String, required: true },
    choices: { type: [String], required: true },
    answerIndex: { type: Number, required: true },
    passage: { type: String },
    prompt: { type: String },
    hint: { type: String },
  },
  { _id: false }
);

// Schema chính cho ExerciseGroup
const ExerciseGroupSchema = new Schema<ExerciseGroup>(
  {
    title: { type: String, required: true },
    level: { type: String, enum: ["basic", "intermediate", "advanced"], required: true },
    desc: { type: String, required: true },
    progress: { type: Number },
    category: { type: String, enum: ["vocabulary", "grammar", "reading", "listening", "writing"] },
    questions: { type: [QuestionSchema], required: true },
  },
  { timestamps: true }
);

export default mongoose.model<ExerciseGroup>("ExerciseGroup", ExerciseGroupSchema);
