import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Ongs from "./pages/Ongs/Ongs";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home/App";
import Restaurants from "./pages/Restaurants/Restaurants";
import Producers from "./pages/Producers/Producers";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/ongs",
    element: <Ongs />,
  },
  {
    path: "/restaurants",
    element: <Restaurants />,
  },
  {
    path: "/producers",
    element: <Producers />,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
