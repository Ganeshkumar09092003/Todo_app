import React from 'react'
import clsx from "clsx";
import CustomDatePicker from './CustomDatePicker';

const InputField = ({ name, value, onChange, label, type, inputImg, placeholder,  className}) => {
  return (
    <div className={clsx("input-field-container",className)}>
        <p className="input-label">{label}</p>
        <div className={clsx("input-wrapper", type === "text-area" && "textarea-wrapper")}>
            <img src={inputImg} className='input-field-img' alt={`${label} icon`} />
            {type === "date" ? (
                <CustomDatePicker name={name} date={value}  onDateChange={onChange}/>
            ): type === "textarea" ? (
                <textarea name= {name} value={value} placeholder={placeholder} className='textarea-feild-input' rows={3} onChange={onChange} />
            ): (
                <input
                name={name} 
                type={type}
                value={value}
                placeholder={placeholder}
                className='textarea-field-input'
                onChange={onChange} />
            )}
        </div>
    </div>

  )
}

export default InputField