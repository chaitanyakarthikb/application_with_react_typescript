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
    <ul className='todos--section'>
      {filteredTodos.map((todo: Todo) => {
        return (
          <>
            <li className="list--component">
              <input
                type="checkbox"
                onChange={() => handleCheckBoxChange(todo.id)}
                checked={todo.completed}
              />
              <span className={todo.completed ? 'overwrite' : ''}>{todo.todo}</span>
             
              {todo.completed && (
                <button className='todo--button' onClick={() => handleDeleteClick(todo.id)}>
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
