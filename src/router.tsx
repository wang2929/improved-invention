import CreateCardsPage from "./pages/CreateCardsPage";
import HomePage from "./pages/Homepage";
import NotFoundPage from "./pages/NotFoundPage";
import SearchPage from "./pages/SearchPage";
import ViewCardsPage from "./pages/ViewCardsPage";
import App from "./App";
import { createBrowserRouter } from "react-router";

const router = createBrowserRouter(
    [
        {
            path:'/',
            element:<App/>,
            children: [
                {
                    index: true,
                    element: <HomePage/>
                },
                {
                    path:'search',
                    element: <SearchPage/>
                },
                {
                    path:'recipe/:recipe',
                    element: <ViewCardsPage/>,
                },
                {
                    path:'create',
                    element: <CreateCardsPage/>
                },
                {
                    path:'*',
                    element: <NotFoundPage/>
                }
            ]
        }
    ]
)

export default router;