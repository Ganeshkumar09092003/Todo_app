import React, { useCallback, useState } from 'react'
import EditTaskImg from '../assets/edit.svg'
import clsx from 'clsx'
import updateTaskAPI from '../api/updateTaskAPI.js'
import TitleImg from '../assets/title-placeholder-img.svg'
import Memo from '../assets/memo.svg'
import Calender from '../assets/calendar.svg'
import InputField from './ui/inputField.jsx'

const EditTask = ({task, showTaskListScreen, fetchAllTasks}) => {
    const [taskTitle, setTaskTitle] = useState(task.title ?? "");
    const [taskDescription, setTaskDescription] = useState(task.description ?? "")
    const [taskDueDate, setTaskDueDate] = useState(task.due_date ? new Date(task.due_date) : undefined)
    const [loading, setLoading] = useState(false)

    const handleTitleChange = useCallback(function(e){
        setTaskTitle(e.target.value)
    },[])

    const handleDescriptionChange = useCallback(function(e){
        setTaskDescription(e.target.value)
    },[])

    const handleDateChange = useCallback(function(date){
        setTaskDueDate(date)
    },[])

    const validate = useCallback(function(values){
        const {taskTitle, taskDescription} = values;
        if(taskTitle && taskDescription){
            return true
        }
        else{
            const errorMsg = "Please fill the title or description";
            console.log(errorMsg);
            return false;
        }
    },[])

    const handleResponse = useCallback(function(responseData){
            console.log(responseData)
            if(responseData.success){
                console.log("handle successfully");
                fetchAllTasks();
            }
        },[fetchAllTasks])
    
    const handleError = useCallback((errorMsg) => {
        alert(errorMsg);
        console.log(errorMsg)
    },[])

    const editTask = useCallback(function(values, taskId){
        updateTaskAPI(values, taskId, handleResponse, handleError, setLoading)
    },[handleError, handleResponse])

    const handleEditTask = useCallback(function(){
        const values = {
            taskTitle,
            taskDescription,
            taskDueDate
        }
        const isValid = validate(values);
        if(isValid) editTask(values, task._id)
    },[editTask, task._id, taskDescription, taskTitle, taskDueDate, validate])


  return (
    <div className='create-task-section'>
        <div className="create-task-card">
            <img src={EditTaskImg} alt="Edit Task" width={263}/>
            <h1 className='create-task-title-text'>Edit Task</h1>

            <InputField name="edit-task-title" value={taskTitle} onChange={handleTitleChange} label="Title" type="text" inputImg={TitleImg} placeholder="Title"/>

            <InputField name="edit-task-description" value={taskDescription} onChange={handleDescriptionChange} label="Description" type="text" inputImg={Memo} placeholder="Description" className="input-margin"/>

            <InputField name="edit-task-due-date" label="Due date" type="date" value={taskDueDate} onChange={handleDateChange} inputImg={Calender} 
            placeholder="Due Date"
            className="input-margin"/>

            <div className="add-edit-task-btns">
                <button className={clsx("btn","edit-task-btn", loading ? "disabled-delete-btn" : "cursor-pointer")} disabled={loading} onClick={handleEditTask}>{loading ? "Saving" : "Save"}</button>
                <button className="btn cancel-btn cursor-pointer" onClick={showTaskListScreen}>Cancel</button>
            </div>
        </div>
    </div>
  )
}

export default EditTask