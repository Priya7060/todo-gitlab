// A tiny demo program. Run it with:  npm start
import { TodoManager, FEATURES_DONE } from "./todo";

const manager = new TodoManager();

console.log("Features done so far:", FEATURES_DONE);

// >>> ADD YOUR DEMO LINES BELOW THIS LINE <<<
//   Use console.log(...) to show your feature working.
// Person C: Update and Delete demo

manager.seed([
  { id: 1, title: "Buy milk", done: false, priority: "low" },
  { id: 2, title: "Complete assignment", done: false, priority: "high" },
  { id: 3, title: "Read book", done: true, priority: "medium" },
]);

console.log("Initial Todos:", manager.dump());

console.log("Updated Todo:", manager.update(1, { title: "Buy groceries" }));

console.log("Toggled Todo:", manager.toggle(2));

console.log("Removed Todo:", manager.remove(3));

console.log("Final Todos:", manager.dump());