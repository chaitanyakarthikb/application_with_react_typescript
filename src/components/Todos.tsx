import React from 'react'
import { useTodos, type Todo } from '../store/todos'
import { useLocation } from 'react-router-dom';

const Todos = () => {
  const { todos,handleStatus,handleDeleteTodo } = useTodos()!;
  const handleCheckBoxChange = (id:number)=>{
    handleStatus(id);
  }

  const handleDeleteClick = (id:number)=>{
    handleDeleteTodo(id);
  }
  let filteredTodos = todos;
  const location = useLocation();
  if(location.pathname.includes("completed")){
    filteredTodos=todos.filter((todo:Todo)=>todo.completed===true);
  }else if(location.pathname.includes("pending")){
    filteredTodos=todos.filter((todo:Todo)=>todo.completed===false);
  }else{
    filteredTodos=todos;
  }
  return (
    <ul>
      {filteredTodos.length === 0 && <p>Nothing of that sort now currently!</p>}
      {filteredTodos.map((todo: Todo) => {
        return (
          <>
            <li>
              {todo.todo}
              <input
                type="checkbox"
                onChange={() => handleCheckBoxChange(todo.id)}
                checked={todo.completed}
              />
              {todo.completed && (
                <button onClick={() => handleDeleteClick(todo.id)}>
                  Delete
                </button>
              )}
            </li>
          </>
        );
      })}
    </ul>
  );
};

export default Todos
