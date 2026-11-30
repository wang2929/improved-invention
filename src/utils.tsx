export interface ICard {
    id: string;
    title: string;
    sections: Array<string>;
}
export interface INote {
    id: string;
    text: string;
}
export interface IUrl {
    id: string;
    url: string;
}

export function Card(id: string, title: string, sections: Array<string>) : ICard {
    return { id: id, title: title, sections: sections }
}
export function Note(id: string, text: string) : INote {
    return { id: id, text: text }
}
export function Url(id: string, url: string) : IUrl {
    return { id: id, url: url }
}

// Need to do a lot of local storage stuff. Honestly not sure how I'll keep everything.
export function jsonToLocal(card : ICard, sections : Array<IUrl | INote>) : void {
    localStorage.setItem(card.id, JSON.stringify(card));
    sections.map((x) => localStorage.setItem(x.id, JSON.stringify(x)));
}

export function localCardToJson(id : string) : ICard {
    const data : string = localStorage.getItem(id) || "";
    if (!data) return Card("", "", []); 
    const json = JSON.parse(data)
    return Card(json.id, json.title, json.sections);
}

export function idToUrl(id : string) : IUrl {
    const data : string = localStorage.getItem(id) || "";
    if (!data) return Url("", "not found");
    const json = JSON.parse(data);
    return Url(json.id, json.url);
}

export function idToNote(id : string) : INote {
    const data : string = localStorage.getItem(id) || "";
    if (!data) return Note("", "not found");
    const json = JSON.parse(data);
    return Note(json.id, json.text);
}

export const test_cards : Array<ICard> = [
    {
        id: "card:test_card",
        title: "Main",
        sections: ["note:test_note", "url:test_url"]
    }
];
export const test_notes : Array<INote> = [
    {
        id:"note:test_note",
        text:"This is a test note"
    }
];
export const test_urls : Array<IUrl> = [
    {
        id:"url:test_url",
        url:"https://youtube.com"
    }
];