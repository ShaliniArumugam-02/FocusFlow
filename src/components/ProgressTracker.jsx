import React from 'react'

const ProgressTracker = ({tasks}) => {
    const completedTasks = tasks.filter((t)=>t.completed).length
    const totalTasks = tasks.length;
    const percentage = totalTasks == 0? 0:(completedTasks/totalTasks)*100

 return (
    <div className="flex flex-col items-center bg-sand p-4 rounded-md w-full  mx-auto">
      <p className="mb-2 font-semibold ">
        {completedTasks} out of {totalTasks} tasks completed
      </p>
      <div className="w-full bg-[#D8AE7E] rounded-full h-6">
        <div
          className="bg-mocha h-6 rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}

export default ProgressTracker