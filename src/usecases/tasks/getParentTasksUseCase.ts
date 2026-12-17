import { Task } from "@/models/task.model";
import { taskRepository } from "@/repositories/task-repository";

export async function getParentTasksUseCase(
  isIncludedComple: boolean,
  repo = taskRepository,
): Promise<Task[]> {
  try {
    return await repo.getParentTasks(isIncludedComple);
  } catch (err) {
    console.error(err);
    if (err instanceof Error) {
      throw err;
    } else {
      throw new Error("タスク一覧の取得に失敗しました。");
    }
  }
}
