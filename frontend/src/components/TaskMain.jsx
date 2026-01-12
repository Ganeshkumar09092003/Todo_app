import React, { useCallback, useEffect, useMemo, useState } from 'react'
import Loading from './ui/Loading'
import fetchTaskAPI from '../api/fetchTaskAPI.js'
import CreateTask from './CreateTask.jsx'
import EditTask from './EditTask.jsx'

import NoTask from './NoTask.jsx'
import TaskList from './TaskList.jsx'
import ViewTask from './ViewTask.jsx'


const TaskMain = () => {
    const [currComponent, setCurrComponent] = useState("loading")
    const [tasks, setTasks] = useState([])
    const [activeTaskId, setActiveTaskId] = useState("")
    const [boardView, setBoardView] = useState(false)

    const activeTask = useMemo(() => {
        return tasks.find((task) => task._id === activeTaskId)
    },[tasks, activeTaskId])


    const showNoTaskScreen = useCallback(() => {
        setCurrComponent("noTask")
    },[])

    const showTaskListScreen = useCallback(() => {
        setCurrComponent("taskList")
    },[])

    const showCreateTaskScreen = useCallback(() => {
        setCurrComponent("createTask")
    },[])

    const showEditTaskScreen = useCallback(() => {
        setCurrComponent("editTask")
    },[])

    const showViewTaskScreen = useCallback(() => {
        setCurrComponent("viewTask")
    },[])

    const handleResponse = useCallback((responseData) => {
        const extractedTasks = responseData.tasks
        setTasks(extractedTasks)
        if(extractedTasks.length){
            showTaskListScreen()
        } else{
            showNoTaskScreen()
        }
    },[showTaskListScreen, showNoTaskScreen])

    const handleError = useCallback((errorMessage) => {
        alert(errorMessage);
        console.error(errorMessage);
        
    },[])

    const fetchAllTasks = useCallback(() => {
        fetchTaskAPI(handleResponse, handleError)
    },[handleResponse, handleError])

    useEffect(() => {
        fetchAllTasks();
    }, [fetchAllTasks])

    const changeTaskStatus = useCallback(function(status, taskId){
        setTasks((prevTasks) => {
            return prevTasks.map(task => {
                if(task._id === taskId){
                    return {...task, status}
                }
                return task
            })
        })
    }, [])

  return (
    <>
        {currComponent === "loading" && <Loading/>}
        <div id="container-div">
            {currComponent === "noTask" && <NoTask showCreateTaskScreen={showCreateTaskScreen}/>}
            {currComponent === "taskList" && <TaskList tasks={tasks} fetchAllTasks={fetchAllTasks} showViewTaskScreen={showViewTaskScreen} showEditTaskScreen={showEditTaskScreen} setActiveTaskId={setActiveTaskId} setTasks={setTasks} showCreateTaskScreen={showCreateTaskScreen} changeTaskStatus={changeTaskStatus}
            boardView={boardView}
            setBoardView={setBoardView}/>}
            {currComponent === "createTask" && <CreateTask fetchAllTasks={fetchAllTasks} showTaskListScreen={showTaskListScreen}/>}
            {currComponent === "viewTask" && <ViewTask showTaskListScreen={showTaskListScreen} task={activeTask} setActiveTaskId={setActiveTaskId} fetchAllTasks={fetchAllTasks} showEditTaskScreen={showEditTaskScreen} changeTaskStatus={changeTaskStatus} />}
            {currComponent === "editTask" && <EditTask fetchAllTasks={fetchAllTasks} showTaskListScreen={showTaskListScreen}  task={activeTask}/>}
        </div>
    </>
  )
}

export default TaskMain