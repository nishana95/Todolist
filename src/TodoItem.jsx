import React, { useState } from 'react';

const TodoItem = ({ todo, onToggle, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const isToday = (dateString) => {
    if (!dateString) return false;
    const today = new Date();
    const todoDate = new Date(dateString);
    return today.toDateString() === todoDate.toDateString();
  };

  const isOverdue = (dateString) => {
    if (!dateString) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todoDate = new Date(dateString);
    todoDate.setHours(0, 0, 0, 0);
    return todoDate < today && !todo.completed;
  };

  const handleEdit = () => {
    if (isEditing) {
      onEdit(todo.id, editText);
      setIsEditing(false);
    } else {
      setIsEditing(true);
    }
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''} ${isOverdue(todo.date) ? 'overdue' : ''}`}>
      <input
        type="checkbox"
        className="todo-checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <div className="todo-content">
        {isEditing ? (
          <input
            type="text"
            className="edit-input"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleEdit()}
          />
        ) : (
          <span className="todo-text">{todo.text}</span>
        )}
        {todo.date && (
          <span className={`todo-date ${isToday(todo.date) ? 'today' : ''} ${isOverdue(todo.date) ? 'overdue-text' : ''}`}>
            {formatDate(todo.date)}
          </span>
        )}
      </div>
      <div className="todo-actions">
        {isEditing ? (
          <>
            <button className="save-button" onClick={handleEdit}>
              ✓
            </button>
            <button className="cancel-button" onClick={handleCancel}>
              ✕
            </button>
          </>
        ) : (
          <>
            <button className="edit-button" onClick={() => setIsEditing(true)}>
              ✏️
            </button>
            <button className="complete-button" onClick={() => onToggle(todo.id)}>
              {todo.completed ? '↩️' : '✓'}
            </button>
            <button className="delete-button" onClick={() => onDelete(todo.id)}>
              ×
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TodoItem;
