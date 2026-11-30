import CreateCardsPage from "./pages/CreateCardsPage";
import HomePage from "./pages/Homepage";
import NotFoundPage from "./pages/NotFoundPage";
import SearchPage from "./pages/SearchPage";
import ViewCardsPage from "./pages/ViewCardsPage";
import App from "./App";
import { createBrowserRouter, createHashRouter } from "react-router";

const createRouter = import.meta.env.PROD ? createHashRouter : createBrowserRouter;
const router = createRouter(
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