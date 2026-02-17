import React, { useState } from 'react';

const TodoInput = ({ onAddTodo }) => {
  const [inputValue, setInputValue] = useState('');
  const [selectedDate, setSelectedDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;
    
    onAddTodo(inputValue.trim(), selectedDate);
    setInputValue('');
    setSelectedDate('');
  };

  return (
    <form className="todo-input-container" onSubmit={handleSubmit}>
      <div className="input-group">
        <input
          type="text"
          className="form-control todo-input"
          placeholder="What needs to be done?"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <input
          type="date"
          className="form-control date-input"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          min={new Date().toISOString().split('T')[0]}
        />
        <button type="submit" className="btn btn-primary add-button">
          <span className="plus-icon">+</span>
        </button>
      </div>
    </form>
  );
};

export default TodoInput;
