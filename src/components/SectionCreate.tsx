import { useState } from "react"

export default function SectionCreate(
    id: number, 
    section : Array<string>, 
    setSection: React.Dispatch<React.SetStateAction<string[]>>) : React.JSX.Element {
    
    const labelClass = "p-2 col-start-2 text-xl"
    const inputClass = "text-white shadow-md border-1 border-gray-500 rounded-md p-2 col-span-3"
    const removeButtonClass = "rounded-sm border-1 border-red-500 text-red-50 text-sm p-1 m-2"

    const removeSection = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>, id : number) => {
        e.preventDefault();
        setSection([...section].filter(item => item !== `Section${id}`))
    }

    return (
    <div>
        <fieldset key={`Section${id}`}>
            <legend>Section {id}</legend>
            <button className={removeButtonClass} onClick={(e) => removeSection(e, id)}>Remove</button>
            <label className={labelClass} htmlFor={`Link${id}`} form='cardinfo'>Link</label>
            <input className={inputClass} type='text' id={`Link${id}`} form='cardinfo' placeholder='https://www.example.com'/>
            <label className={labelClass} htmlFor={`Note${id}`} form='cardinfo'>Link</label>
            <textarea className={inputClass} form="cardinfo" id={`Note${id}`} rows={5} cols={36} placeholder="Recipe notes" />
        </fieldset>
    </div>
    );
}