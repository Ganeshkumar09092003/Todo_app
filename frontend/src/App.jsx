import React from 'react'
import MainLayout from './components/MainLayout.jsx'
import TaskMain from './components/TaskMain.jsx'

const App = () => {
  return (
    <div>
      <MainLayout>
        <TaskMain/>
      </MainLayout>
    </div>
  )
}

export default App