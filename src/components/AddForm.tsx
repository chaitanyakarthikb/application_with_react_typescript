import React, { useState, type FormEvent } from 'react'
import { useTodos } from '../store/todos';

const AddForm = () => {
  const [todo,setTodo] = useState('');
  const {handleAddTodo} = useTodos()!;
  const handleSubmit = (e:FormEvent)=>{
    e.preventDefault();
    handleAddTodo(todo);
    setTodo('');
  }
  return (
    <form className='addForm' onSubmit={(e)=>handleSubmit(e)}>
      <input type="text" value={todo} onChange={(e)=>setTodo(e.target.value)} placeholder='Write your todo' />
      <button>Add</button>
    </form>
  )
}

export default AddForm
