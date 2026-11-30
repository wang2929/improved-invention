import type { INote } from "../utils"

export default function NoteView(note: INote) {
    return (
        <div key={note.id} id={note.id}>
            <p>{note.text}</p>
        </div>
    )
}