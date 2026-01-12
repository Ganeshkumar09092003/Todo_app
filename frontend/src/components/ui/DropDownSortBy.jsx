import clsx from 'clsx'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import ArrowDown from '../../assets/arrow-down.svg'

const DropDownSortBy = ({ placeholder, value, onChange, options }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const selectRef = useRef(null)

    const toogleMenuDisplay = useCallback(() => {
        setIsMenuOpen(prev => !prev)
    }, [])

    useEffect(() => {
        function handleClickOutside(event) {
            if (selectRef.current && !selectRef.current.contains(event.target)) {
                setIsMenuOpen(false)
            }
        }

        document.addEventListener("mousedown", handleClickOutside)
        return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [])

    const handleOptionChange = useCallback((option) => {
        onChange(option)
        setIsMenuOpen(false)
    }, [onChange])

    const selectedOption = useMemo(() => {
        return options.find(option => option.value === value)
    }, [options, value])

    return (
        <div ref={selectRef} className='dropdown-container'>
            <div className="value-container" onClick={toogleMenuDisplay}>
                <span className={clsx("dropdown-value", !value && "dropdown-placeholder")}>
                    {selectedOption?.label ?? placeholder}
                </span>
                <img src={ArrowDown} alt="DropDown Icon" />
            </div>

            {isMenuOpen && (
                <div className='menu-list'>
                    {options.map(option => (
                        <div
                            key={option.value + "-option"}
                            className='menu-list-option'
                            onClick={() => handleOptionChange(option.value)}
                        >
                            {option.label}
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default DropDownSortBy
