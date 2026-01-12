import clsx from 'clsx'
import moment from 'moment'
import React from 'react'
import { forwardRef } from 'react'
import DatePicker from 'react-datepicker'
import "react-datepicker/dist/react-datepicker.css";

const CustomDatePicker = ({name, date, onDateChange, isClear = true}) => {
    const CustomInput = forwardRef(({value, onClick}, ref) => {
        const formatedDate = value ? moment(new Date(value)).format("DD MMM YYYY") : "Due Date"
   
  return (
    <button className={clsx("datepicked-btn",value ? "date-input-value" : "date-input-placeholder")} onClick={onClick} ref={ref}>{formatedDate}</button>
  )
   });
   return(
    <div className="input-field-date-picker">
        <DatePicker name={name} selected={date} onChange={onDateChange} isClearable={isClear} customInput={<CustomInput/>} />
    </div>
   )
}

export default CustomDatePicker