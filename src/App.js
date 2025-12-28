import React from 'react';
import './App.css';
import { useState } from 'react';


function App() {
  const [task ,setTask] = useState('');
  const [tasks ,setTasks] = useState([]);

  const addTask =() =>{
    if(task.trim()==="")return;
    setTasks([ task, ...tasks]);
    setTask("")
  }

  const deleteTask =(index)=>{
    setTasks(tasks.filter((_,i)=>i!==index));
  };
  return (
    <>
    <div className="App">
     <h1> TODO LIST</h1>
     <input  type='text' 
     value={task} onChange={(e) => setTask(e.target.value)}
     placeholder='enter task'/>
     <button onClick={addTask}> add</button>
     <ul>
      {tasks.map((t,index)=>(
        <li key={index}>{t}
      <button className='delete' onClick={()=>deleteTask(index)}>
      Delete
     </button>
        </li>
    
      ))}
     </ul>
   
    </div>
     <footer className="footer">
        <p>Made by Rutvik Maida</p>
         &copy; {new Date().getFullYear()} Maida's Brother's All rights reserved.
         <p>{new Date().getDate()}</p>
      </footer>
    </>
  );
}

export default App;
