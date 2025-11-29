"use client"

import React, { createContext, useContext, useState } from "react";

export type Exercise = {
  id: string;
  title: string;
  level: string;
  category: string;
};

export type User = {
  id: string;
  email: string;
  role: string;
};

type DashboardContextType = {
  exercises: Exercise[];
  users: User[];
  addExercise: (ex: Omit<Exercise, 'id'>) => void;
  deleteExercise: (id: string) => void;
  deleteUser: (id: string) => void;
};

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [exercises, setExercises] = useState<Exercise[]>([
    { id: "e1", title: "Vocabulary - Basics", level: "Basic", category: "Vocabulary" },
    { id: "e2", title: "Grammar - Present", level: "Intermediate", category: "Grammar" },
  ]);

  const [users, setUsers] = useState<User[]>([
    { id: "u1", email: "alice@example.com", role: "User" },
    { id: "u2", email: "bob@example.com", role: "Admin" },
  ]);

  function addExercise(ex: Omit<Exercise, "id">) {
    const id = `e${Date.now()}`;
    setExercises((s) => [{ id, ...ex }, ...s]);
  }

  function deleteExercise(id: string) {
    setExercises((s) => s.filter((x) => x.id !== id));
  }

  function deleteUser(id: string) {
    setUsers((s) => s.filter((u) => u.id !== id));
  }

  return (
    <DashboardContext.Provider value={{ exercises, users, addExercise, deleteExercise, deleteUser }}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) throw new Error("useDashboard must be used within DashboardProvider");
  return ctx;
}
