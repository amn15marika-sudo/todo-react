import { useState, useRef } from "react";
import TodoList from "./TodoList";

function App() {
  const [todos, setTodos] = useState([
    { id: 1, name: "Todo1", completed: false }
  ]);

  const todoNameRef = useRef();

  const handleAddTodo = () => {
    // ここは追加ボタンを押した時の処理
    console.log(todoNameRef);
  };

  return (
    <div>
      <TodoList todos={todos} />
      <input type="text" ref={todoNameRef} />
      <button onClick={handleAddTodo}>タスクを追加</button>
      <button>Clear Completed</button>
      <div>残りのタスク:0</div>
    </div>
  );
}

export default App;