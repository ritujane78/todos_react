import React, {useState} from 'react'
import './App.css';
import TodoTable from './components/TodoTable';
import NewTodoForm from './components/NewTodoForm';

function App() {
  const [todos, setTodos] = useState([
    {todoNumber: 1, todoDescription: 'Feed Dog', todoAsignee: 'User One'},
    {todoNumber: 2, todoDescription: 'Water Plants', todoAsignee: 'User Two'},
    {todoNumber: 3, todoDescription: 'Clean the house', todoAsignee: 'User One'},
  ])

  const [showAddTodos, setShowAddTodos] = useState(false);  
    const addTodo = (description, assigned)=> {
    let rowNumber = 0;
    if(todos.length > 0){
      rowNumber = todos[todos.length -1].todoNumber + 1 ;
    }else{
      rowNumber = 1;
    }
    const addTodo = {
      todoNumber:rowNumber,
      todoDescription: description,
      todoAsignee: assigned
    }
    setTodos(todos => [...todos, addTodo]);
  }
  const deleteTodo = (deleteTodoNumber) => {
    console.log(deleteTodoNumber);
    let filtered = todos.filter((todo) => todo.todoNumber !== deleteTodoNumber);

    setTodos(filtered);
  }
  return (
    <div className='mt-5 container'>
      <div className='card'>
        <div className='card-header'>
          Your Todo's 
        </div>
            <div className='card-body'>
              <TodoTable 
              todos ={todos}
              deleteTodo = {deleteTodo}
              />
              <button className="btn btn-primary" onClick={() => setShowAddTodos(!showAddTodos)}>
                {showAddTodos ? 'Close New Todo':'New Todo'}
                </button>
              {showAddTodos &&
              <NewTodoForm addTodo = {addTodo} />
              }
            </div>
      </div>
    </div>
  );
}

export default App;
