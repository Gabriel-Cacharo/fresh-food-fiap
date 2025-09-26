import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Ongs from "./pages/Ongs/Ongs";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home/App";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/ongs",
    element: <Ongs />,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
