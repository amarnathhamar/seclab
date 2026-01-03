import { useState } from "react";
function app(){
const [tasks,setTask]=useState([])
const [text,setText]=useState("")

const addtask=()=>{
    setTask([...tasks , {name:text , completed: false} ])
    setText("")

}
const deleteTask=(index)=>{
  setTask(tasks.filter((_,i)=> i !== index))

}

    return(
        <>
        <h1>to-do list</h1>
        <input
        value={text} 
        onChange={(e)=>setText(e.target.value)}
        placeholder="enter task"
        />
        <button onClick={addtask}>add</button>
        <ul>
         {tasks.map((task,index)=>(
            <li key={index}>
                <input
                type="checkbox"
                checked={tasks.completed}
                />
             <span>{task.name}</span>
             <button onClick={()=>deletetask(index)}>delete</button>
            </li>

         ))} 
        </ul>
        </>
    )
}
export default app;