import React from 'react'

const TaskList = ({tasks , updateTask , deleteTask}) => {
const toggleComplete = (index)=>{
    const updatedTask = {...tasks[index], completed: !tasks[index].completed}
            updateTask(updatedTask,index)
}

  return (
  <div>
    <ul className='bg-sand p-2' >
        {tasks.map((task,index)=>{
            return (            
            <li key={index}
            className='flex justify-between mb-4 bg-[#FFE0B5] p-2 rounded-xl'>
                <div>
                    <span className={`mr-3 ml-2 ${task.completed ? "line-through text-latte" : ""}`}>{task.text}</span>
                    <small>({task.priority},{task.category})</small>
                </div>
                <div>
                    <button onClick={()=>toggleComplete(index)}
                        className='mr-5'>
                        {task.completed ? "Undo" : "Completed"}</button>
                    <button onClick={()=>{
                        deleteTask(index)
                    }} className='mr-2'>
                        Delete</button>
                </div>
            </li>
            )
        })}

    </ul>
  </div>
  )
}

export default TaskList