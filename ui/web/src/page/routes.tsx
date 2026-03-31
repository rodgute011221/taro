import { createBrowserRouter } from "react-router";
import Home from "./Home/Home";
import About from "./About/About";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />
  },
  {
    path: "/About",
    element: <About />
  }
]);
