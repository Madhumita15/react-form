import React from 'react'
import type { InputProps } from '../typescript/interface/form.interface'
import PropTypes from 'prop-types'

const Input: React.FC<InputProps> = ({type, id, name, placeholder ,handleChange, value}) => {

  return (
    <>
     <input
            type={type}
            id={id}
            name={name}
            placeholder={placeholder}
            className="outline-none border-2 border-gray-300 p-1  rounded-md w-[350px] "
            onChange={handleChange}
            value={value}
          />
   
    </>
  )
}

Input.propTypes = {
    name: PropTypes.string.isRequired,
    handleChange: PropTypes.func.isRequired,
    value: PropTypes.string.isRequired

}

export default Input