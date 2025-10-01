
import { createBrowserRouter } from "react-router-dom";
import Login from "./pages/login/login";
import Home from "./pages/home/home";
import Items from "./pages/items/items";
import Settings from "./pages/settings/settings";


const router = createBrowserRouter([
    {path: '/', element: <Login/>},
    {path: '/pages/home', element: <Home/>},
    {path: '/pages/items', element: <Items/>},
    {path: '/pages/settings', element: <Settings/>},
]
)

export default router;