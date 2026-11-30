import { useParams } from "react-router"
import type { ICard } from "../utils";
import CardView from "../components/CardView";
import { localCardToJson } from "../utils";

// Take a card ID from the URL and view it on this page
// TODO: add redirect to search page if recipe not found
export default function ViewCardsPage() {
    let params  = useParams();
    let id = `card:${params.recipe}`
    let recipe : ICard = localCardToJson(id);
    if (recipe.title === "") {
        // Change to a redirect to the search page
        return (
            <div>
                <h1>Recipe not found</h1>
            </div>
        )
    }
    else {
        return (
            <div>
                {CardView(recipe)}
            </div> 
        )
    }
}