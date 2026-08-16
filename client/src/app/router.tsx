import { createBrowserRouter } from "react-router-dom";

import Archive from "../pages/Archive";
import Home from "../pages/Home";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/archive",
    element: <Archive />,
  },
]);