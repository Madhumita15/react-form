import type { ChangeEvent } from "react"

export interface FormDataInterface{
    rollNo: string
    name: string
    email: string
    phone: string
    department: string

}

export interface InputProps{
    type: string
    id: string
    name: string
    placeholder: string
    handleChange: (e: ChangeEvent<HTMLInputElement>)=> void
    value: string
}