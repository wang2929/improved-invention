import type { IUrl } from "../utils"

export default function UrlView(url: IUrl) {
    return (
        <div key={url.id} id={url.id}>
            <h2>Link</h2>
            <iframe id={url.id} title="Link, will make a better title later" width="400" height="300" src={url.url}/>
        </div>
    )
}