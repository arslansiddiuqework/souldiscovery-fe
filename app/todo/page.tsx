import type { Metadata } from "next";
import { TodoApp } from "@/components/todo/todo-app";
import { privateMetadata } from "@/lib/site";

export const metadata: Metadata = {
  ...privateMetadata("To-Do List"),
  description: "A calm, modern to-do list for small daily intentions.",
};

export default function TodoPage() {
  return (
    <div className="page-shell pb-8">
      <TodoApp />
    </div>
  );
}
