import React, { useCallback, useEffect, useMemo, useState, useRef } from 'react'
import getLabelsAPI from '../api/getLabelsAPI.js';
import updateLabelsAPI from '../api/updateLabelsAPI.js';
import { LucideTag, TagIcon, X } from 'lucide-react';

const LabelSelector = ({task, selectedLabels, setSelectedLabels, placeholder = "type a label"}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [labels, setLabels] = useState([])
    const [searchInput, setSearchInput] = useState("");
    const [matchingLabels, setMatchingLabels] = useState([])
    const dropDownRef = useRef(null);
    const taskId = task._id;

    const toogleSelector = useCallback(() => {
        setIsOpen((isOpen) => !isOpen)
    },[])

    const handleSetMatchingLabels = useCallback((matchingLabelsToSet) => {
        const filteredLabels = matchingLabelsToSet.filter((label) => !selectedLabels.includes(label))
        setMatchingLabels(filteredLabels)
    },[selectedLabels])

    const handleGetLabelresponse = useCallback((responseData) => {
        setLabels(responseData.labels || []);
        handleSetMatchingLabels(responseData.labels || [])
    },[handleSetMatchingLabels])

    const handleError = useCallback((errorMsg) => {
        console.error(errorMsg);
        alert(errorMsg)
        setIsOpen(false)
    },[])

    const handleUpdateResponse = useCallback(() => {
        // updating to backend
        getLabelsAPI(handleGetLabelresponse, handleError)
    },[handleGetLabelresponse, handleError, isOpen])

    useEffect(() => {
        updateLabelsAPI(selectedLabels, taskId, handleUpdateResponse, handleError)
    }, [selectedLabels, taskId, handleUpdateResponse, handleError])

    useEffect(() => {
        if(isOpen){
            getLabelsAPI(handleGetLabelresponse, handleError)
        }
    },[handleGetLabelresponse, handleError, isOpen])

    useEffect(() => {
            function handleOutsideClick(event) {
                if (dropDownRef.current && !dropDownRef.current.contains(event.target)) {
                    setIsOpen(false)
                }
            }
    
            document.addEventListener("mousedown", handleOutsideClick)
            return () => document.removeEventListener("mousedown", handleOutsideClick)
        }, [])

        const handleInputChange = useCallback((e) => {
            const inputValue = e.target.value;
            setSearchInput(inputValue)
            const matching = labels.filter((label) => label.toLowerCase().includes(inputValue.toLowerCase()));
            handleSetMatchingLabels(matching)
        },[handleSetMatchingLabels, labels])

        const handleLabelSelect = useCallback((label) => {
      if (!selectedLabels.includes(label)) {
        setSelectedLabels((prev) => [...prev, label]);
      }
    },
    [selectedLabels, setSelectedLabels, handleSetMatchingLabels])

        const handleLabelDeselect = useCallback(
    (label) => {
      setSelectedLabels((prev) =>
        prev.filter((item) => item !== label)
      );
      setSearchInput("");
      setMatchingLabels([]);
    },
    [setSelectedLabels]
  );

    const handleCreateLabel = useCallback(() => {
        const newLabel = searchInput.trim()
        if (!newLabel || labels.includes(newLabel)) return;

    setLabels((prev) => [...prev, newLabel]);
    setSelectedLabels((prev) => [...prev, newLabel]);
    setSearchInput("");
    },[handleSetMatchingLabels, labels, searchInput, selectedLabels])

    const isTyping = useMemo(() => 
        Boolean(searchInput.trim().length)
    , [searchInput])

  return (
    <div ref={dropDownRef} className='label-selector-container'>
      <div className="view-task-info-box clickable flex" onClick={toogleSelector}>
        <TagIcon/>
        <p className="label-12">Labels</p>
        </div>  
        {isOpen && (
            <div className=' label-selector label-12'>
                <input type="text" value={searchInput} onChange={handleInputChange} placeholder={placeholder} />
                <div className="labels-list-overflow">
                    {!isTyping && (
                    <ul className="label-selector-container">
                        {selectedLabels.map((label) => (
                            <li key={`${label}-selected`} className='selected-label'>
                                <LucideTag width={13} height={13} />{label}
                                <button onClick={(e) => {
                                    e.stopPropagation();
                                    handleLabelDeselect(label);
                                }}><X/></button>
                            </li>
                        ))}
                    </ul>
                )}
                <ul className='matching-label-list'>
                    {matchingLabels.map((label) => (
                        <li 
                            key={`${label}-listed`} 
                            className='matching-label'
                            onClick={() => handleLabelSelect(label)}
                        >
                            <LucideTag width={13} height={13} />{label}
                        </li>
                    ))}
                </ul>
                    {isTyping && !labels.includes(searchInput) && (
                        <button onClick={handleCreateLabel} className=' create-label-btn'>Create</button>
                    ) }
                </div>
            </div>
        )}
    </div>
  )
}

export default LabelSelector