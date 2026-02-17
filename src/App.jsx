import { useState, useEffect } from 'react'
import Header from './Header'
import TodoInput from './TodoInput'
import TodoList from './TodoList'
import Filter from './Filter'
import './App.css'

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text, date) => {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false,
      date: date,
      createdAt: new Date().toISOString()
    };
    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const editTodo = (id, newText) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  const getFilteredTodos = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    switch (filter) {
      case 'today':
        return todos.filter(todo => {
          if (!todo.date) return false;
          const todoDate = new Date(todo.date);
          todoDate.setHours(0, 0, 0, 0);
          return todoDate.getTime() === today.getTime();
        });
      case 'completed':
        return todos.filter(todo => todo.completed);
      case 'upcoming':
        return todos.filter(todo => {
          if (!todo.date || todo.completed) return false;
          const todoDate = new Date(todo.date);
          todoDate.setHours(0, 0, 0, 0);
          return todoDate > today;
        });
      default:
        return todos;
    }
  };

  const getCounts = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const todayCount = todos.filter(todo => {
      if (!todo.date) return false;
      const todoDate = new Date(todo.date);
      todoDate.setHours(0, 0, 0, 0);
      return todoDate.getTime() === today.getTime();
    }).length;
    
    const completedCount = todos.filter(todo => todo.completed).length;
    
    const upcomingCount = todos.filter(todo => {
      if (!todo.date || todo.completed) return false;
      const todoDate = new Date(todo.date);
      todoDate.setHours(0, 0, 0, 0);
      return todoDate > today;
    }).length;
    
    return {
      all: todos.length,
      today: todayCount,
      completed: completedCount,
      upcoming: upcomingCount
    };
  };

  const filteredTodos = getFilteredTodos();
  const counts = getCounts();

  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center">
      <div className="container-fluid">
        <div className="row justify-content-center">
          <div className="col-lg-10 col-xl-8">
            <div className="app">
              <div className="container-fluid">
                <Header />
                <TodoInput onAddTodo={addTodo} />
                <Filter 
                  filter={filter}
                  onFilterChange={setFilter}
                  allCount={counts.all}
                  todayCount={counts.today}
                  completedCount={counts.completed}
                  upcomingCount={counts.upcoming}
                />
                <TodoList 
                  todos={filteredTodos}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                  onEdit={editTodo}
                />
                {todos.length > 0 && (
                  <div className="todo-footer">
                    <span className="todo-count">
                      {counts.all - counts.completed} {counts.all - counts.completed === 1 ? 'item' : 'items'} left
                    </span>
                    {counts.completed > 0 && (
                      <button className="clear-button" onClick={clearCompleted}>
                        Clear completed
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
