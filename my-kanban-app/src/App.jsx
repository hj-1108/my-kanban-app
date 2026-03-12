import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const columnTitles = ["Todo", "In Progress", "Done"];

  // 1. Memory: Initialize state by checking LocalStorage first
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('savedTasks');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [input, setInput] = useState("");

  // 2. Persistence: Save to LocalStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('savedTasks', JSON.stringify(tasks));
  }, [tasks]);

  // 3. Logic: Add a new task
  const addTask = () => {
    if (input.trim() === "") return;
    const newTask = {
      id: Date.now().toString(), // Using string for easy comparison later
      title: input,
      status: "Todo"
    };
    setTasks([...tasks, newTask]);
    setInput("");
  };

  // 4. Interaction: Drag Start
  const handleDragStart = (e, taskId) => {
    e.dataTransfer.setData("taskId", taskId);
  };

  // 5. Interaction: Drop Logic
  const handleDrop = (e, newStatus) => {
    const taskId = e.dataTransfer.getData("taskId");
    const updatedTasks = tasks.map(task => {
      if (task.id === taskId) {
        return { ...task, status: newStatus };
      }
      return task;
    });
    setTasks(updatedTasks);
  };

  // 6. Bonus: Delete Task (Recruiters love extra features)
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="board-container">
      <h1 className="main-title">GDG Kanban Board</h1>
      
      {/* Task Input Section */}
      <div className="add-task-container">
        <input 
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          placeholder="What needs to be done?"
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      <div className="kanban-board">
        {columnTitles.map((title) => (
          <div 
            key={title} 
            className="column"
            onDragOver={(e) => e.preventDefault()} // Allow dropping
            onDrop={(e) => handleDrop(e, title)}
          >
            <h2 className="column-header">{title}</h2>
            <div className="task-list">
              {tasks
                .filter(task => task.status === title)
                .map(task => (
                  <div 
                    key={task.id} 
                    className="task-card"
                    draggable="true"
                    onDragStart={(e) => handleDragStart(e, task.id)}
                  >
                    <div className="card-header">
                      <h3>{task.title}</h3>
                      <button className="delete-btn" onClick={() => deleteTask(task.id)}>×</button>
                    </div>
                  </div>
                ))
              }
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;