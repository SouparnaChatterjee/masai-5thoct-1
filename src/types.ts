// Task priority using enum
export enum Priority {
  LOW = "Low",
  MEDIUM = "Medium",
  HIGH = "High",
}

// Task structure
export interface Task {
  id: number;
  description: string;
  priority: Priority;
  completed: boolean;
}
