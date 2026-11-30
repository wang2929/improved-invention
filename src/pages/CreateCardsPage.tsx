import { useState } from "react";
import { Card, Note, Url, jsonToLocal } from "../utils";

// Create new cards here. Include title and the option to add URL and notes
// TODO: Make more responsive buttons, 
//      move url and note counters to global, 
//      figure out how invalid chars in title map to url parameters (e.g. spaces, emojis), 
//      Change repeat title log to user alert
//      Add a recipe card button to link recipes together
export default function CreateCardsPage() : React.JSX.Element {
    const [section, setSection] = useState<Array<string>>([]);
    const [url, setUrl] = useState<number>(0);
    const [note, setNote] = useState<number>(0);

    const labelClass = "p-2 col-start-2 text-xl"
    const inputClass = "text-white shadow-md border-1 border-gray-500 rounded-md p-2 col-span-3"
    const buttonClass = "rounded-md border-1 border-gray-500 bg-gray-800 p-1 m-2"
    const removeButtonClass = "rounded-sm border-1 border-red-500 text-red-50 text-sm p-1 m-2"

    const addSection = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>, type: string) : void => {
        e.preventDefault();
        let val = `${type}:${type === "url" ? url : note}`;
        setSection([...section].concat(val));
        type === "url" ? setUrl(url + 1) : setNote(note + 1);
    }

    const removeSection = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>, val: string) : void => {
        e.preventDefault();
        setSection([...section].filter(item => item !== val))
    }

    const saveRecipe = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Replace spaces with hyphens later
        // @ts-ignore
        const id = `card:${e.target.elements["title"].value}`
        if (id === "") {
            // Change to user alert. I think I can make this a form warning instead
            console.log("Title required");
            return;
        }
        else if (localStorage.getItem(id)) {
            // Change to user alert
            console.log("recipe already exists");
            return;
        }
        else if (section.length === 0) {
            // Change to user alert
            console.log("Please add some videos or notes to this recipe.")
            return;
        }
        else {
            // @ts-ignore
            const recipeJson = Card(id, e.target.elements["title"].value, section);
            // @ts-ignore
            const sectionJson = section.map((x : string) => x.split(":")[0] === "url" ? Url(x, e.target.elements[x].value) : Note(x, e.target.elements[x].value))
            jsonToLocal(recipeJson, sectionJson);
            // Clear everything after
        }
    }

    const sectionItems = section.map((elem : string) => {
        let e = elem.split(":")
        return <div className="grid grid-cols-3 mx-auto flex max-w-sm bg-gray-800 p-2 m-3 rounded-xl shadow-lg min-h-20" key={`label${elem}`}>
            { e[0] === "url" ? (<>
                <label className={labelClass} htmlFor={elem} form="cardinfo">Link</label>
                <button className={removeButtonClass} onClick={(e) => removeSection(e, elem)}>Remove</button>
                <input className={inputClass} type="text" name={elem} form="cardinfo" placeholder="https://www.example.com"/>
                </>): 
                (<>
                <label className={labelClass} htmlFor={elem} form="cardinfo">Notes</label>
                <button className={removeButtonClass} onClick={(e) => removeSection(e, elem)}>Remove</button>
                <textarea className={inputClass} form="cardinfo" name={elem} rows={5} cols={36} placeholder="Recipe notes" />
                </>) }
        </div>
    })

    return (
        <div>
            <h1>Create Recipe</h1>
            <form id="cardinfo" onSubmit={(e) => saveRecipe(e)}>
                <div className="text-lg p-2">
                    <label className="text-lg p-2" htmlFor="title">Recipe name: </label>
                    <input className="text-white text-md bg-gray-800 rounded-md shadow-md p-1 border-2 border-gray-500" type="text" id="title" name="title"/>
                </div>
                <div className="text-lg p-2">
                    <button className={buttonClass} id="cardinfo" type="button" onClick={(e) => addSection(e, "url")}>Add Section</button>
                </div>
                <ul id="sections">
                    {sectionItems}
                </ul>
                <button className={buttonClass + "text-xl"} type="submit">Save</button>
            </form>
        </div>
    )
}