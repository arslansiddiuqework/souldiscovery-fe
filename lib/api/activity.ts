import { hasSessionHint } from "@/lib/auth-client";
interface ActivityEntry {
  type: string;
  name: string;
  description?: string;
  duration?: number;
}

export async function logActivity(
  data: ActivityEntry
): Promise<{ success: boolean; data: any }> {
  if (!hasSessionHint()) throw new Error("Not authenticated");

  const response = await fetch("/api/activity", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to log activity");
  }

  return response.json();
}

export async function getActivityHistory(): Promise<{ success: boolean; data: any[] }> {
  if (!hasSessionHint()) throw new Error("Not authenticated");

  const response = await fetch("/api/activity", {
    method: "GET",
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to fetch activities");
  }

  return response.json();
}

export async function getTodayActivities(): Promise<{ success: boolean; data: any[] }> {
  if (!hasSessionHint()) throw new Error("Not authenticated");

  const response = await fetch("/api/activity/today", {
    method: "GET",
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to fetch today's activities");
  }

  return response.json();
}

export async function deleteActivity(activityId: string): Promise<{ success: boolean; message: string }> {
  if (!hasSessionHint()) throw new Error("Not authenticated");

  const response = await fetch(`/api/activity/${activityId}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to delete activity");
  }

  return response.json();
}
