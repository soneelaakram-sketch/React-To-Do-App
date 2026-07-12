import React, { useState, useEffect } from 'react';
import './index.css'; // CSS file ko link krna

function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });
  
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (inputValue.trim() !== '') {
      setTodos([...todos, { text: inputValue, completed: false }]);
      setInputValue('');
    }
  };

  // Enter key press krne par bhi task add ho jaye
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  const toggleComplete = (indexToUpdate) => {
    const newTodos = todos.map((todo, index) => {
      if (index === indexToUpdate) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    });
    setTodos(newTodos);
  };

  const deleteTodo = (indexToUpdate) => {
    const newTodos = todos.filter((_, index) => index !== indexToUpdate);
    setTodos(newTodos);
  };

  return (
    <div className="todo-container">
      <h2>🚀 My To-Do List</h2>
      
      {/* Input Section */}
      <div className="input-section">
        <input 
          type="text" 
          className="todo-input"
          placeholder="Add a new task..." 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyPress}
        />
        <button className="add-btn" onClick={addTodo}>Add</button>
      </div>

      {/* Display List Section */}
      <ul className="todo-list">
        {todos.length === 0 ? (
          <p className="empty-msg">No tasks for today. Chill scene hai! 😎</p>
        ) : null}
        
        {todos.map((todo, index) => (
          <li key={index} className="todo-item">
            <span 
              onClick={() => toggleComplete(index)}
              className={`todo-text ${todo.completed ? 'completed' : ''}`}
            >
              {todo.text}
            </span>
            <button className="delete-btn" onClick={() => deleteTodo(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;