import mongoose, { Schema, Document } from "mongoose";

// Interface cho TypeScript
export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role?: "student" | "teacher" | "admin";
  level?: "basic" | "intermediate" | "advanced";
  createdAt?: Date;
  updatedAt?: Date;
}

// Schema Mongoose
const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["student", "teacher", "admin"],
      default: "student",
    },
    level: {
      type: String,
      enum: ["basic", "intermediate", "advanced"],
      default: "basic",
    },
  },
  { timestamps: true }
);

export default mongoose.model<IUser>("User", UserSchema);
