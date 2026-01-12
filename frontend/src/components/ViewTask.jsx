import React, { useState } from 'react'
import Modal from './ui/Modal'
import StatusDropDown from './StatusDropDown'
import { AlarmCheckIcon, PenBoxIcon, TagIcon, Trash2Icon, XIcon } from 'lucide-react'
import CheckedBlue from '../assets/blue-checked.svg'
import DeleteTask from '../components/ui/DeleteTask.jsx'
import moment from 'moment'
import LabelSelector from './LabelSelector.jsx'

const ViewTask = ({
    showTaskListScreen,
    task,
    setActiveTaskId,
    fetchAllTasks,
    showEditTaskScreen,
    changeTaskStatus
}) => {

    const [showDeleteTaskPopup, setShowDeleteTaskPopup] = useState(false)
    const [selectedLabels, setSelectedLabels] = useState(task?.labels || [])

    const handleEditTask = function (e) {
    //    e.stopPropagation()
        setActiveTaskId(task._id)
        showEditTaskScreen()
    }

    const openDeleteTaskPopup = () =>{
        setShowDeleteTaskPopup(true)
    }
        
    const closeDeleteTaskPopup = () => setShowDeleteTaskPopup(false)

    return (
        <Modal isOpen={true} onClose={showTaskListScreen}>
            <div className="flex justify-between view-task-header">
                <div className="flex">
                    <span className='task-icon-wrapper'>
                        <img src={CheckedBlue} alt="TaskIcon" className='task-icon'/>
                    </span>
                    <h2 className='view-task-title'>{task.title}</h2>
                </div>

                <div className="flex items-center gap-2">
                    <StatusDropDown
                        value={task.status}
                        taskId={task._id}
                        changeTaskStatus={changeTaskStatus}
                    />
                    <div className='close-modal-btn'>
                        <XIcon onClick={showTaskListScreen}/>
                    </div>
                </div>
            </div>

            <div className="flex">
                <div className="view-task-left-section">
                    <pre className='view-task-description'>
                        {task?.description}
                    </pre>

                   
                </div>

                    <div className="view-task-right-section">
                        {task.due_date && (
                            <div className='view-task-info-box'>
                                <p className="label-14">Due Date</p>
                                <div className='flex date-container'>
                                    <AlarmCheckIcon/>
                                    <p className="date-text">{moment(task.due_date).format("DD-MM-YYYY")}</p>
                                </div>
                            </div>
                        )}
                        <LabelSelector task={task} selectedLabels={selectedLabels} setSelectedLabels={setSelectedLabels} />
                        <div className="view-task-info-box flex clickable label-14" onClick={handleEditTask}>
                            <PenBoxIcon/>
                            Edit Task
                        </div>

                        <div className="view-task-info-box flex clickable label-14" onClick={openDeleteTaskPopup}>
                            <Trash2Icon/>
                            Delete Task
                        </div>
                    </div>
            </div>
            {showDeleteTaskPopup &&  <DeleteTask isOpen={showDeleteTaskPopup} onClose={closeDeleteTaskPopup} task={task} fetchAllTasks={fetchAllTasks}/>}
        </Modal>
    )
}

export default ViewTask
