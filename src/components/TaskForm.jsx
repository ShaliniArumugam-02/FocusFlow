import React from 'react'
import {useState} from 'react'

const TaskForm = ({addTask}) => {
const [task,setTask]= useState("")
const [priority,setPriority]=useState("Medium")
const[category,setCategory]=useState("General")
 const handleSubmit = (e)=>{
    e.preventDefault()
    addTask({text:task,priority,category,completed:false})
    setTask("")
    setPriority("Medium")
    setCategory("General")
 }

  return (
    
 <form onSubmit={handleSubmit} 
 className='mt-5 flex justify-between bg-sand p-3 items-center'>
    <div className='rounded-l-xl mt-3 mb-4'>
        <input type="text" 
        placeholder='Enter Your Task'
        onChange={(e)=>setTask(e.target.value)}
        value={task}
        required
        className=' p-3 border-collapse rounded-l-lg w-[750px] outline-none placeholder-latte'/>
        <span><button className='bg-mocha text-white p-3 rounded-r-xl w-28' 
        type="submit">Add Task</button></span>
    </div>
    <div>
        <select onChange={(e)=>setPriority(e.target.value)}
            value={priority}
            className='bg-cocoa text-white p-2 rounded-md mr-4 mt-3 mb-4 border-none outline-none '>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
        
        </select>

        <select onChange={(e)=>setCategory(e.target.value)}
            value={category}
            className='bg-cocoa text-white p-2 rounded-md mt-3 mb-4' >
            <option value="General">General</option>
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
        
        </select>
    </div>
 </form>
  )
}

export default TaskForm