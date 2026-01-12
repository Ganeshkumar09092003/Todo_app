import React, { useCallback, useState } from 'react'
import Checkedblue from '../assets/blue-checked.svg'
import DeleteTask from './ui/DeleteTask.jsx'
import { AlarmClock, TagIcon, Pencil, Delete} from 'lucide-react'
import RedTag from '../assets/red-tag.svg';
import moment from 'moment';
import StatusDropDown from './StatusDropDown.jsx'

const TaskTile = ({
    task, onClick, fetchAllTasks,changeTaskStatus, setActiveTaskId, showEditTaskScreen, boardView,
}) => {

    const [showDeleteTaskPopup, setShowDeleteTaskPopup] = useState(false)

    const handleEditTask = useCallback((e) => {
        e.stopPropagation();
        setActiveTaskId(task._id)
        showEditTaskScreen(true)
    },[setActiveTaskId, showEditTaskScreen, task._id])

    const handleDeleteTask = useCallback((event) => {
        event.stopPropagation();
        setShowDeleteTaskPopup(true);
    },[])

    const closeDeleteTask = useCallback(() => {
        setShowDeleteTaskPopup(false)
    },[])

  return (
    <>
      <div className="task-tile-container cursor-pointer" onClick={onClick}>
        <div>
            <div className="flex">
            <span className="task-icon-wrapper">
                <img src={Checkedblue} className='task-icon'/>
            </span>
            <div className="task-text-wrapper">
                <p className="task-primary-text">
                    {task?.title}
                </p>
                <p className='task-secondary-text'>{task?.description}</p>
            </div>
        </div>
        {!boardView && task.labels.length ? (
            <span className='labels-icon-wrapper'>
                <TagIcon/>
                <span className='labels-row'>
                     {task.labels.join(', ')}
                </span>
            </span>
        ) : null}
      </div>
      <div className='action-items-container'>
        <StatusDropDown value={task.status} taskId={task._id} changeTaskStatus={changeTaskStatus} />

            <div className="action-items-container">
                {task.due_date && (
                    <div className="flex date-container">
                        <AlarmClock/>
                        <p className="date-text">
                            {moment(task.due_date).format("DD-MM-YYYY")}

                        </p>
                    </div>
                )}
                <div className='edit-container cursor-pointer' onClick={handleEditTask}>
                    <Pencil/>
                </div>

                <div className='delete-container cursor-pointer' onClick={handleDeleteTask}>
                    <Delete/>
                </div>
            </div>
        </div>
        
        {
            boardView && task.labels.length ? (
                <span className='labels-icon-wrapper'>
                    <img src={RedTag} alt="Label icon" />
                    <span className='labels-row'>
                         {task.labels.join(', ')}
                    </span>
                </span>
            ) : null 
        }
    </div>
      
     <DeleteTask
        isOpen={showDeleteTaskPopup}
        onClose={closeDeleteTask}
        task={task}
        fetchAllTasks={fetchAllTasks}
      />
    </>
  )
}

export default TaskTile