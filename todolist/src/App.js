
import React, { useState,useEffect } from 'react';
import './App.css';
import joystonjudah from "./images/joystonjudah.jpg";

const App = () => {
  const [todo, setTodo] = useState('');
  const [todoList, setTodoList] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  

  const startEdit = (id) => {
    const item = todoList.find((item) => item.id === id);
    setIsEditing(true);
    setEditId(id);
    setTodo(item.text);
  };

  const addTodo = async () => {
  if (todo.trim() === '') return;
  const timestamp = new Date().toISOString();
  await fetch('http://localhost:8000/api/todos/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: todo, completed: false, created_at: timestamp })
  });
  fetchTodos();
  setTodo('');
};

  useEffect(() => {
  fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const response = await fetch('http://localhost:8000/api/todos/');
    const data = await response.json();
    setTodoList(data);
  };

  const updateTodo = async () => {
    if (todo.trim() === '') return;

    await fetch(`http://localhost:8000/api/todos/${editId}/`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: todo, completed: false })
    });

    setIsEditing(false);
    setEditId(null);
    setTodo('');
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await fetch(`http://localhost:8000/api/todos/${id}/`, {
      method: 'DELETE',
    });
    fetchTodos();
  };

  const toggleComplete = async (id) => {
    const todoItem = todoList.find((item) => item.id === id);
    await fetch(`http://localhost:8000/api/todos/${id}/`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...todoItem, completed: !todoItem.completed })
    });
    fetchTodos();
  };



  return (
    <div className="form-container" style={{ backgroundImage: `url(${joystonjudah})`,}}>
      <div className='app-container'>
        <h1>To-Do-List</h1>
        <div className="input-container">
          <input
            type="text"
            placeholder='Add a new task...'
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
          />
          {
            isEditing ? (
              <button className="update-btn" onClick={updateTodo}>Update</button>
            ) : (
              <button className="add-btn" onClick={addTodo}>Add</button>
            )
          }
        </div>
        <ul className="todo-list">
           {todoList.map((item) => (
          <li
            key={item.id}
            style={{
              cursor: 'pointer',
              textDecoration: item.completed ? 'line-through' : 'none',
              color: item.completed ? 'gray' : 'black'
            }}
          >
          <div onClick={() => toggleComplete(item.id)}>
            <span>{item.text}</span><br />
            <small style={{ fontSize: '0.8em', color: '#555' }}>
              {item.created_at ? new Date(item.created_at).toLocaleString() : ''}
            </small>
            <br/>
            {item.updated_at && (
              <small style={{ fontSize: '0.8em', color: '#999' }}>
                Last Updated: {new Date(item.updated_at).toLocaleString()}
              </small>
            )}
          </div>
          <div>
            <button
              className='edit-btn'
              onClick={(e) => {
                e.stopPropagation();
                startEdit(item.id);
              }}
            >Edit</button>&nbsp;
            <button
              className='delete-btn'
              onClick={(e) => {
                e.stopPropagation();
                deleteTodo(item.id);
              }}
            >Delete</button>
          </div>
          </li>
           ))}
        </ul> 
      </div>
    </div>
  );
};

export default App;


