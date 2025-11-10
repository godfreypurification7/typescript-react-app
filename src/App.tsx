import React, { useState } from 'react';
import './App.css';
import Todos from './Component/Todos';
import AddTodo from './Component/AddTodo';
import { TodoType } from './Component/types';

const todosData: TodoType[] = [
  { id: "1", title: 'todo title 1' },
  { id: "2", title: 'todo title 2' },
  { id: "3", title: 'todo title 3' },
  { id: "4", title: 'todo title 4' },
  { id: "5", title: 'todo title 5' },
  { id: "6", title: 'todo title 6' },
];

const App = () => {
  const [todos, setTodos] = useState<TodoType[]>(todosData);

  // ✅ Correct version of handleAddNewTodo
  const handleAddNewTodo = (newTodo: TodoType) => {
    setTodos(prevState => [...prevState, newTodo]);
  };

  const handleDeleteTodo = (id: string) => {
    const filteredTodos = todos.filter(todo => todo.id !== id);
    setTodos(filteredTodos);
  };

  return (
    <div className="App">
      <AddTodo handleAddNewTodo={handleAddNewTodo} />
      <Todos todos={todos} handleDeleteTodo={handleDeleteTodo} />
    </div>
  );
};

export default App;

// https://www.youtube.com/watch?v=Tu7wnSzQifA&t=35s


