import type { ICard } from "../utils"
import { idToNote, idToUrl } from "../utils";
import NoteView from "./NoteView";
import UrlView from "./UrlView";

export default function CardView(card : ICard) {
    const sections : Array<React.JSX.Element> = card.sections.map((id : string) => {
        let type = id.split(":")[0];
        return type === "url" ? UrlView(idToUrl(id)) : NoteView(idToNote(id));
    })
    return (
        <div id="mainCard">
            <h1>{card.title}</h1>
            {sections}
        </div>
    )
}