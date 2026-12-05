import { createBrowserRouter } from "react-router-dom";
import RootLayout from "./Pages/RootLayout";
import Portfolio from "./Pages/Portfolio";
import Project from "./Pages/Project";

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Portfolio/>,
      }, 
      {
        path:"project/:id",
        element: <Project/>
      }
    ]
  }
])

export default router