
// ======================================================================
//  src/todo.ts  --  THE ONE SHARED FILE
//
//  Person A, B and C ALL edit this same file on different branches.
// ======================================================================

// ---------- 1. SHARED TYPES ------------------------------------------

export type Priority = "low" | "medium" | "high";

export interface Todo {
  id: number;
  title: string;
  done: boolean;
  priority: Priority;
}

// >>> ADD YOUR NEW TYPES BELOW THIS LINE <<<
// B: TodoFilter

export interface TodoFilter {
  done?: boolean;
  priority?: Priority;
  search?: string;
}

// ---------- 2. PROGRESS TRACKER --------------------------------------

export const FEATURES_DONE: string[] = ["starter", "filter"];

// ---------- 3. THE TODO MANAGER --------------------------------------

export class TodoManager {
  private todos: Todo[] = [];
  private nextId = 1;

  // Helpers provided for you

  seed(items: Todo[]): void {
    this.todos = items.map((t) => ({ ...t }));
    const biggest = this.todos.reduce(
      (max, t) => Math.max(max, t.id),
      0
    );
    this.nextId = biggest + 1;
  }

  dump(): Todo[] {
    return this.todos.map((t) => ({ ...t }));
  }

  // >>> ADD YOUR METHODS BELOW THIS LINE <<<

  // ----- Person B: get / filter -----

  getAll(): Todo[] {
    return this.todos.map((t) => ({ ...t }));
  }

  getById(id: number): Todo | undefined {
    const todo = this.todos.find((t) => t.id === id);
    return todo ? { ...todo } : undefined;
  }

  filter(options: TodoFilter = {}): Todo[] {
    return this.todos
      .filter((t) => {
        if (
          options.done !== undefined &&
          t.done !== options.done
        ) {
          return false;
        }

        if (
          options.priority !== undefined &&
          t.priority !== options.priority
        ) {
          return false;
        }

        if (
          options.search !== undefined &&
          !t.title.toLowerCase().includes(
            options.search.toLowerCase()
          )
        ) {
          return false;
        }

        return true;
      })
      .map((t) => ({ ...t }));
  }

  // ----- end of Person B -----

  //   C: update(), toggle(), remove(), removeCompleted(),
  //   markAllDone(), clearAll()

}
