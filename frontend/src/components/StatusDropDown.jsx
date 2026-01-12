import React, { useRef, useEffect, useState, useCallback, useMemo } from "react";
import changeStatusAPI from "../api/changeStatusAPI.js";
import clsx from "clsx";
import { ArrowDownSquare } from "lucide-react";

const options = [
  { display: "Open", value: "Open", className: "status-open" },
  { display: "In Progress", value: "In-Progress", className: "status-in-progress" },
  { display: "Completed", value: "Completed", className: "status-completed" },
];

const StatusDropDown = ({ value = options[0].value, taskId, changeTaskStatus }) => {
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDropDown = useCallback((e) => {
    e.stopPropagation();
    setIsOpen((prev) => !prev);
  }, []);

  const currentStatus = useMemo(
    () => options.find((o) => o.value === value) || options[0],
    [value]
  );

  const handleResponse = useCallback(
    (responseData) => {
      changeTaskStatus(responseData.task.status, taskId);
      setLoading(false);
      setIsOpen(false);
    },
    [changeTaskStatus, taskId]
  );

  const handleError = useCallback((err) => {
    console.error(err);
    setLoading(false);
  }, []);

  const handleOptionClick = useCallback(
    (e, newValue) => {
      e.stopPropagation();
      if (newValue !== value) {
        setLoading(true);
        changeStatusAPI(newValue, taskId, handleResponse, handleError,setLoading);
      }
    },
    [value, taskId, handleResponse, handleError]
  );

  return (
    <div ref={dropdownRef} className="status-dropdown">
      <button
        type="button"
        disabled={loading}
        className={clsx("status-btn", currentStatus.className)}
        onClick={toggleDropDown}
      >
        {currentStatus.display}
        {!loading && <ArrowDownSquare />}
      </button>

      {isOpen && (
        <ul className="dropdown-menu">
          {options.map((option) => (
            <li
              key={option.value}
              className="dropdown-item"
              onClick={(e) => handleOptionClick(e, option.value)}
            >
              {option.display}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default StatusDropDown;
