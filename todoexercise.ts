import readline from "readline";
import chalk from "chalk";

// Define Todo type// add new types -
type Priority = "high" | "medium" | "low";
type Category = "work" | "school" | "personal";

type Todo = {
  id: number;
  text: string;
  priority: Priority;
  category: Category;
  done: boolean;
}

// Store todos in memory (array)
let todos: Todo[] = [];

// Create readline interface ///
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Add a new todo
const addTodo = (): void => {
  rl.question(chalk.red("Enter task: "), (text: string) => {
    if (text.trim() === "") {
      console.log(chalk.blue("Task cannot be empty!\n"));
      return showMenu();
    }

    rl.question("Priority (high/medium/low): ", (priority: string) => {    //added new priority n category //
      const p = priority === "high" || priority === "low" ? priority : "medium";

      rl.question("Category (work/school/personal): ", (category: string) => {
        const c = category === "work" || category === "school" ? category : "personal";
        let nextId = 1;

        const newTodo: Todo = {
          id: nextId++,
          text: text.trim(),
          priority: p,
          category: c,
          done: false,
        };

        todos.push(newTodo);
        console.log(chalk.bold.green(` ==== ✓ Todo added ===`));
        showMenu();
      });
    });
  });
};


// List all todos
const listTodos = (): void => {
  console.log("\nYour Todos:");
  if (todos.length === 0) {
    console.log(chalk.magentaBright("❌ No todos yet!\n"));
  } else {
    todos.forEach((todo) => {
      console.log(chalk.bgBlueBright(
        `${todo.id}. [${todo.done ? "DONE" : "TODO"}] [${todo.priority.toUpperCase()}] [${todo.category}] ${todo.text}`
      ));
    });
    console.log("");
  }
  showMenu();
};


// added Done command (NEW)-

const markDone = (): void => {
  rl.question("Enter task ID to mark as done: ", (input: string) => {
    const id: number = Number(input);
    const todo: Todo | undefined = todos.find((t) => t.id === id);

    if (!todo) {
      console.log(chalk.bgBlueBright("❌ Task not found\n"));
    } else {
      todo.done = true;
      console.log(chalk.bgGreen(" ✔ Task marked as complete!\n"));
    }
    showMenu();
  });
};

// added new Search  command//-(NEW)

const searchTodos = (): void => {
  rl.question("Enter keyword to search: ", (keyword: string) => {
    const results: Todo[] = todos.filter((todo) =>
      todo.text.toLowerCase().includes(keyword.toLowerCase())
    );

    console.log("\nSearch Results:");
    if (results.length === 0) {
      console.log(chalk.bgCyan("No matching todos.\n"));
    } else {
      results.forEach((todo: Todo) => {
        console.log(chalk.bgYellowBright(
          `${todo.id}. [${todo.done ? "DONE" : "TODO"}] ${todo.text}`
        ));
      });
      console.log("");
    }
    showMenu();
  });
};


// Remove a todo
const removeTodo = (): void => {
  rl.question("Enter task ID to remove: ", (input: string) => {
    const id: number = parseInt(input);

    // Use filter to create new array without the todo
    const updatedTodos: Todo[] = todos.filter((todo: Todo) => todo.id !== id);

    if (updatedTodos.length === todos.length) {
      console.log(chalk.red("❌ Task not found\n"));
    } else {
      todos = updatedTodos;
      console.log(chalk.red("🗑️ Todo removed!"));
    }

    showMenu();
  });
};


// Clear all todos//NEW//-
const clearTodos = (): void => {
  rl.question(chalk.bgYellow("Delete ALL todos? (yes/no): "), (answer: string) => {
    if (answer.toLowerCase() === "yes") {
      todos = [];
      console.log(chalk.bgBlueBright("✓ All todos cleared!\n"));
    } else {
      console.log("Clear cancelled.\n");
    }
    showMenu();
  });
};

// Handle command logic
const handleCommand = (command: string): void => {
  switch (command.trim().toLowerCase()) {
    case "add":
      addTodo();
      break;
    case "list":
      listTodos();
      break;
    case "remove":
      removeTodo();
      break;
    case "done":
      markDone();
      break;
    case "search":
      searchTodos();
      break;
    case "clear":
      clearTodos();
      break;
    case "exit":
      console.log(chalk.red("Goodbye!"));
      rl.close();
      break;
    default:
      console.log("Unknown command\n");
      showMenu();
  }
};

// Show menu and handle commands
const showMenu = (): void => {
  console.log("\n=== Todo List App ===");
  console.log("Commands: Add, List, Done, Search, Remove, Clear,  Exit \n");
  process.stdout.write("> ");
  rl.question("", (command: string) => {
    handleCommand(command);
  });
};

// Start the app
// console.log("\n=== Todo List App ===");
// console.log("Commands: Add, List, Done, Search, Remove, Clear,  Exit \n");
showMenu();