import { useState, useRef } from "react";
import TodoList from "./TodoList";
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [todos, setTodos] = useState([]);

  const todoNameRef = useRef();

  const handleAddTodo = () => {
    const name = todoNameRef.current.value;
    if (name === "") return;

    setTodos(prevTodos => {
      return [...prevTodos, { id: uuidv4(), name: name, completed: false }];
    });

    todoNameRef.current.value = "";
  };

  // ミューテートしない安全な実装（map で新しい配列／オブジェクトを返す）
  const toggleTodo = (id) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleClear = () => {
    const newTodos = todos.filter((todo) => !todo.completed);
    setTodos(newTodos);
  };

  return (
    <div>
      <TodoList todos={todos} toggleTodo={toggleTodo} />
      <input type="text" ref={todoNameRef} />
      <button onClick={handleAddTodo}>タスクを追加</button>
      {/* ここが抜けてた！ */}
      <button onClick={handleClear}>Clear Completed</button>
      <div>残りのタスク: {todos.filter(todo => !todo.completed).length}</div>
    </div>
  );
}

export default App;