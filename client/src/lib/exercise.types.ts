interface Question {
  id_q: string;
  text: string;
  choices: string[];
  answerIndex: number;
  hint?: string;
  passage?: string;
  prompt?: string;
}

export interface ExerciseGroup {
  _id?: string;
  title: string;
  progress: number;
  desc: string;
  level: "basic" | "intermediate" | "advanced";
  category?: "vocabulary" | "grammar" | "reading" | "listening" | "writing";
  questions: Question[];
}

export interface ExerciseQuestion {
  level: "basic" | "intermediate" | "advanced";
  category: "vocabulary" | "grammar" | "reading" | "listening" | "writing";
  id_q: string;
  text: string;
  choices: string[];
  answerIndex: number;
  hint?: string;
  passage?: string;
  prompt?: string;
};