
import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Dashboard from "./pages/dashboard/dashboard";
import Inventory from "./pages/inventory/inventory";
import Settings from "./pages/settings/settings";
import { Header } from "./components/layout";
import { Navigation } from "./components/layout";


const router = createBrowserRouter([
    {path: '/', element: <App/>},
    {path: '/pages/dashboard', element: <Dashboard/>},
    {path: '/pages/inventory', element: <Inventory/>},
    {path: '/pages/settings', element: <Settings/>},
    {path: '/components/layout', element: <Header/>},
    {path: '/components/layout', element: <Navigation/>},
]
)

export default router;