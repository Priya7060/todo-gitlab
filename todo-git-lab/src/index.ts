// A tiny demo program. Run it with:  npm start
import { TodoManager, FEATURES_DONE } from "./todo";

const manager = new TodoManager();

console.log("Features done so far:", FEATURES_DONE);

// >>> ADD YOUR DEMO LINES BELOW THIS LINE <<<
//   Use console.log(...) to show your feature working.

manager.seed([
  { id: 1, title: "Buy milk", done: false, priority: "low" },
  { id: 2, title: "Pay rent", done: true, priority: "high" },
]);

manager.toggle(1);
manager.remove(2);

console.log("C's demo:", manager.dump());
