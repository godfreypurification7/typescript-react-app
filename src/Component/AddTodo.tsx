import React, {ChangeEvent, useState} from 'react'
import { AddTodoProps } from './types';
const AddTodo = (props: AddTodoProps) => {
    const [title, setTitle]=useState("")
const handleChange=(e: ChangeEvent<HTMLInputElement>)=>{
    setTitle(e.target.value)
};
const handleSubmit=(e: ChangeEvent<HTMLFormElement>)=>{
    e.preventDefault();
    const newTodo={id: new Date().getTime().toString(), title};
    props.handleAddNewTodo(newTodo);
    setTitle("");
};
  return (
    <form onSubmit={handleSubmit}>
     <div className='form-input'>
        <label htmlFor="title">Todo Title: </label>
        <input type="text" 
        value={title} name='title'
        onChange={handleChange}
        required autoFocus/>
        </div>   
        <button type='submit'>Add Todo</button>
        </form>

  )
}

export default AddTodo;