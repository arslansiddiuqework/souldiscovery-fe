import type { Metadata } from "next";
import { TodoApp } from "@/components/todo/todo-app";

export const metadata: Metadata = {
  title: "To-Do List",
  robots: { index: false, follow: false },
  description: "A calm, modern to-do list for small daily intentions.",
};

export default function TodoPage() {
  return (
    <div className="page-shell pb-8">
      <TodoApp />
    </div>
  );
}
