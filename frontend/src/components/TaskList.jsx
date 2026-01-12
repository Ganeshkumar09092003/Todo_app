import React, { useCallback, useMemo, useState } from 'react'
import SearchTasks from './SearchTasks'
import clsx from 'clsx'
import FolderImg from '../assets/folder-white.svg'
import TaskListSidebar from './TaskListSidebar.jsx'
import TaskTile from './TaskTile.jsx'


const TaskList = ({tasks = [],fetchAllTasks, showViewTaskScreen, showEditTaskScreen, setActiveTaskId, setTasks, showCreateTaskScreen,changeTaskStatus, boardView, setBoardView}) => {

  const [searchQuery, setSearchQuery] = useState("")
  const [filteredTasks, setFilteredTasks] = useState([])
  const showSearchResults = useMemo(() => {
    return Boolean(searchQuery.trim().length)
  },[searchQuery])

  const handleViewTask = useCallback((taskId) => {
    setActiveTaskId(taskId)
    showViewTaskScreen();
  },[setActiveTaskId, showViewTaskScreen])

  return (
    <div className='task-list-screen content-section'>
      {/* left sidebar */}
        
        <div className='task-list-left-container'>
          <p className="task-heading">🔥 Tasks</p>
          <TaskListSidebar boardView={boardView} setBoardView={setBoardView} setTasks={setTasks}/>
        </div>

        {/* right sidebar */}
        <div className="task-list-right-container">
          <div className="task-list-right-header">
            {/* Search Task component */}
            <SearchTasks placeholder="Search title and Description" tasks={tasks} setFilteredTasks={setFilteredTasks} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
            {/* Button to add task */}
            <button className='add-task-btn cursor-pointer' onClick={showCreateTaskScreen}>
              <img src={FolderImg} alt="Add task icon" />Add new Task
            </button>
          </div>
          {/* Task list section */}
          <div className={clsx("task-list-right-section", boardView && "board-view")}>
            {(showSearchResults ? filteredTasks : tasks).map((task) => {
              return (
                <TaskTile
                  key={`${task._id}-${showSearchResults ? "result-title" : "task-title"}`}
                  task={task}
                  onClick={() => handleViewTask(task._id)} fetchAllTasks={fetchAllTasks} changeTaskStatus={changeTaskStatus} setActiveTaskId={setActiveTaskId} showEditTaskScreen={showEditTaskScreen} boardView={boardView} 
                />
              );
            })}
          </div>
        </div>
    </div>
  )
}

export default TaskList