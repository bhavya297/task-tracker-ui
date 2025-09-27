import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [error, setError] = useState(''); // NEW: State for the error message

  const fetchTasks = async () => {
    // ... (no changes in this function)
    setIsLoading(true);
    try {
      const response = await fetch('https://tasktrackerapi-bhavya-2025.azurewebsites.net/tasks'); 
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = async (event) => {
    event.preventDefault();
    if (!newTaskTitle.trim()) {
      setError('Task title cannot be empty.'); // NEW: Set the error message
      return; // Stop the function here
    }

    try {
      await fetch('https://tasktrackerapi-bhavya-2025.azurewebsites.net/tasks', { 
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title: newTaskTitle }),
      });
      
      setNewTaskTitle('');
      setError(''); // NEW: Clear any existing error message
      fetchTasks(); 
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  const handleCompleteTask = async (taskId) => {
    // ... (no changes in this function)
    try {
      await fetch(`https://tasktrackerapi-bhavya-2025.azurewebsites.net/tasks/${taskId}/complete`, { 
        method: 'PUT',
      });
      fetchTasks();
    } catch (error) {
      console.error("Error completing task:", error);
    }
  };

  return (
    <div className="App">
      <h1>Task Tracker</h1>
      
      <form onSubmit={handleAddTask} className="add-task-form">
        <input 
          type="text"
          placeholder="Add a new task..."
          value={newTaskTitle}
          onChange={e => setNewTaskTitle(e.target.value)}
        />
        <button type="submit">Add Task</button>
      </form>

      {/* NEW: Conditionally render the error message if it exists */}
      {error && <p className="error-message">{error}</p>}

      <div className="task-list">
        {/* ... (no changes in this section) */}
        {isLoading ? (
          <p>Loading tasks...</p>
        ) : (
          tasks.map(task => (
            <div key={task.id} className={`task-item ${task.isCompleted ? 'completed' : ''}`}>
              <p>{task.title}</p>
              {!task.isCompleted && (
                <button onClick={() => handleCompleteTask(task.id)} className="complete-btn">
                  Mark as Complete
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;