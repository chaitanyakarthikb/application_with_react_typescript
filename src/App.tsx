import React from 'react'
import AddForm from './components/AddForm'
import Todos from './components/Todos';
import Navbar from './components/Navbar';
import './App.css'

const App = () => {
  return (
    <div className='app'>
      <h1>Todo React + Typescript</h1>
      <Navbar />
      <AddForm />
      <Todos />
    </div>
  );
};

export default App
