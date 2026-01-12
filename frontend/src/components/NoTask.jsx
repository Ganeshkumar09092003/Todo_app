import React from 'react'
import FolderWhite from '../assets/folder-white.svg';
import UserIcon from '../assets/user-icon.png';

const NoTask = ({showCreateTaskScreen}) => {
  return (
    <div className='flex flex-col items-center content-section'>
        <div className="content-selection-container flex flex-col justify-center">
            <img src={UserIcon} alt="User with no pending task"  loading='lazy'/>
            <h1 className='no-task-primary-text'>Whoo, You are all done</h1>
            <p>There are no tasks added yet. Click to add new Task</p>
            <button className='btn btn-purple create-task-btn' onClick={showCreateTaskScreen}><img src={FolderWhite} alt="" />Create new Task</button>
        </div>
    </div>
  )
}

export default NoTask