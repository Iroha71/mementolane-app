import { getDb } from "@/lib/db";
import { Task } from "@/models/task.model";

export class TaskRepository {
  /**
   * 親タスクを due_at 順に並べ、各親の直後にその子タスクを due_at 順で並べて取得する。
   * 親が存在しない子タスクは親タスクとして扱う。
   */
  async getAll(isIncludeComplete: boolean): Promise<Task[]> {
    const where = isIncludeComplete ? "" : "WHERE t.completed = 0";
    const sql = `
      SELECT t.* FROM tasks t
      LEFT JOIN tasks p ON t.parent_task_id = p.id
      ${where}
      ORDER BY
        (CASE WHEN p.id IS NULL THEN t.due_at ELSE p.due_at END) IS NULL,
        (CASE WHEN p.id IS NULL THEN t.due_at ELSE p.due_at END) ASC,
        COALESCE(p.id, t.id) ASC,
        p.id IS NOT NULL,
        t.due_at IS NULL,
        t.due_at ASC,
        t.id ASC;`;
    const db = await getDb();

    return await db.select<Task[]>(sql);
  }

  async getParentTasks(isIncludeComplete: boolean): Promise<Task[]> {
    const where = isIncludeComplete ? "" : "AND completed = 0";
    const sql = `
      SELECT * FROM tasks
      WHERE parent_task_id IS NULL ${where};
    `;

    const db = await getDb();

    return await db.select<Task[]>(sql);
  }

  async find(id: number): Promise<Task | null> {
    const db = await getDb();
    const tasks = await db.select<Task[]>("SELECT * FROM tasks WHERE id = $1", [
      id,
    ]);

    return tasks[0] ?? null;
  }

  /** 実績の登録件数（スロット数）を付けてタスクを取得する */
  async findWithActualCount(
    id: number,
  ): Promise<(Task & { actual_count: number }) | null> {
    const db = await getDb();
    const tasks = await db.select<(Task & { actual_count: number })[]>(
      "SELECT tasks.*, \
        (SELECT COUNT(*) FROM actuals WHERE actuals.task_id = tasks.id) AS actual_count \
        FROM tasks WHERE tasks.id = $1;",
      [id],
    );

    return tasks[0] ?? null;
  }

  async create(
    title: string,
    status: string,
    startAt: string | null,
    dueAt: string | null,
    parentId: number | null,
  ): Promise<Task | null> {
    const db = await getDb();
    const createdTask = await db.select<Task[]>(
      "INSERT INTO tasks (title, status, start_at, due_at, parent_task_id) VALUES($1, $2, $3, $4, $5) RETURNING *;",
      [title, status, startAt, dueAt, parentId],
    );

    return createdTask[0] ?? null;
  }

  async update(
    id: number,
    title: string,
    status: string,
    startAt: string | null,
    dueAt: string | null,
    completed: Task["completed"],
  ): Promise<Task | null> {
    const db = await getDb();
    const updatedTask = await db.select<Task[]>(
      "UPDATE tasks SET title = $1, status = $2, start_at = $3, due_at = $4, completed = $5 WHERE id = $6 RETURNING *;",
      [title, status, startAt, dueAt, completed, id],
    );

    return updatedTask[0] ?? null;
  }

  async updateStatus(id: number, status: string): Promise<Task | null> {
    const db = await getDb();
    const updatedTask = await db.select<Task[]>(
      "UPDATE tasks SET status = $1 WHERE id = $2 RETURNING *;",
      [status, id],
    );

    return updatedTask[0] ?? null;
  }

  async updateCompleted(
    id: number,
    completed: Task["completed"],
  ): Promise<Task | null> {
    const db = await getDb();
    const updatedTask = await db.select<Task[]>(
      "UPDATE tasks SET completed = $1 WHERE id = $2 RETURNING *;",
      [completed, id],
    );

    return updatedTask[0] ?? null;
  }
}

export const taskRepository = new TaskRepository();
