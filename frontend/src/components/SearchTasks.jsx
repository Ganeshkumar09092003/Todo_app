import React, { useEffect, useState } from 'react'
import Search from '../assets/search.svg'

const SearchTasks = ({
    placeholder="Search title and Description", tasks, setFilteredTasks, searchQuery, setSearchQuery
}) => {
    const [inputValue, setInputValue] = useState("");
    useEffect(() => {
        const handler = setTimeout(() => {
            setSearchQuery(inputValue)     
        }, 300)

        return () => {
            clearTimeout(handler);
        }
    },[inputValue, setSearchQuery])

    useEffect(() => {
        const filteredTask = tasks.filter((task) => {
            const case1 = task.title.toLowerCase().includes(searchQuery.toLowerCase())

            const case2 = task.description.toLowerCase().includes(searchQuery.toLowerCase())
            return case1 || case2;
        })
        setFilteredTasks(filteredTask)
    },[searchQuery, setFilteredTasks, tasks])

  return (
    <div className='search-box-container'>
        <input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} placeholder={placeholder} />
        <img src={Search} alt="Search Icon" />
    </div>
  )
}

export default SearchTasks