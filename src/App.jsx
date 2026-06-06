import { useState } from 'react'
import './App.css'

function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos]= useState([])
  function addlist(e){
    e.preventDefault();
  if(todo.trim()==='') return;
  const NewTodo= {id: crypto.randomUUID(), text:todo }
  setTodos([...todos,NewTodo]);
  setTodo("")
  }
  function suprimelist(id){
    
   const  Newlist=todos.filter((item)=>(item.id !==id));
    setTodos(Newlist)
  }

  return (
    <div className="flex flex-col justify-center items-center bg-gray-100 h-full w-full">
      <div className="flex gap-40 my-3">
          <input className='border w-1/2 rounded-xl mx-3 px-7' placeholder="Une tâche ici"type="text"  value={todo} onChange={(e)=>setTodo(e.target.value)}/>
          <button className="bg-green-500 px-5 py-1 text-white mx-3 rounded-md hover:bg-gray-500  cursor-pointer"  onClick={addlist}>Ajouter</button>

       </div>

       
       <div className=" bg-gray-200 w-1/2 h-[300px]">
          <ul >
            {todos.map((list,index)=>(
              <li key={list.id} className='flex  justify-between items-center bg-yellow-100 px-4 h-8 mx-2 my-3' >{list.text}
              <button className="bg-red-500 px-5 py-1 text-white mx-3 my-5 flex " onClick={()=>suprimelist(list.id)}> <span className="h-5 w-1 bg-red-500 text-center">X</span ></button>
              </li>

            ))}
          </ul>
       </div>




    </div>
     
        
           
              
)}

export default App

