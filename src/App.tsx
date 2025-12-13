import React from 'react'
import AddForm from './components/AddForm'
import Todos from './components/Todos';
import Navbar from './components/Navbar';


const App = () => {
  return (
    <>
      <h1>Todo React + Typescript</h1>
      <Navbar />
      <AddForm />
      <Todos />
    </>
  );
};

export default App
