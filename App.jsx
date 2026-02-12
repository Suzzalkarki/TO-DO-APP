import { useState } from "react";
function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;

    const newTodo = {
      text: task,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setTask("");
  };

  const markCompleted = (index) => {
    const updatedTodos = todos.map((todo, i) =>
      i === index ? { ...todo, completed: true } : todo
    );
    setTodos(updatedTodos);
  };

  const deleteTask = (indexToDelete) => {
    const updatedTodos = todos.filter((_, index) => index !== indexToDelete);
    setTodos(updatedTodos);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Todo App 🚀</h1>

      <div style={styles.inputContainer}>
        <input
          type="text"
          placeholder="Enter task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
          style={styles.input}
        />
        <button onClick={addTask} style={styles.addButton}>
          Add
        </button>
      </div>

      <ul style={styles.list}>
        {todos.map((todo, index) => (
          <li key={index} style={styles.listItem}>
            <div>
              <span
                style={{
                  ...styles.taskText,
                  textDecoration: todo.completed ? "line-through" : "none",
                  color: todo.completed ? "green" : "black",
                }}
              >
                {todo.text}
              </span>

              {todo.completed && (
                <p style={styles.accomplishedText}>Accomplished ✅</p>
              )}
            </div>

            <div>
              <button
                onClick={() => markCompleted(index)}
                style={styles.tickButton}
              >
                ✔
              </button>

              <button
                onClick={() => deleteTask(index)}
                style={styles.deleteButton}
              >
                ❌
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
const styles = {
  container: {
    maxWidth: "450px",
    margin: "50px auto",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    fontFamily: "Arial",
  },
  title: {
    textAlign: "center",
  },
  inputContainer: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    flex: 1,
    padding: "8px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  addButton: {
    padding: "8px 12px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#4CAF50",
    color: "white",
    cursor: "pointer",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#f4f4f4",
    padding: "10px",
    borderRadius: "5px",
    marginBottom: "10px",
  },
  taskText: {
    fontSize: "16px",
  },
  accomplishedText: {
    fontSize: "12px",
    color: "green",
    margin: "5px 0 0 0",
  },
  tickButton: {
    marginRight: "8px",
    border: "none",
    backgroundColor: "green",
    color: "white",
    borderRadius: "5px",
    padding: "5px 8px",
    cursor: "pointer",
  },
  deleteButton: {
    border: "none",
    backgroundColor: "red",
    color: "white",
    borderRadius: "5px",
    padding: "5px 8px",
    cursor: "pointer",
  },
};
export default App;
