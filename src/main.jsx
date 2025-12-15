import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Home from "./pages/Home.jsx";
import ArtistDetail from "./pages/ArtistDetail.jsx";



const router = createBrowserRouter([
    {
        path: "/",
        Component: Home,
    },
    {
        path: "/artist/:id",
        Component: ArtistDetail,
    }
]);


createRoot(document.getElementById('root')).render(
    <RouterProvider router={router} />,
)