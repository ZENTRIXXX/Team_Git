import "./App.css";

// rrd
import { createBrowserRouter, RouterProvider } from "react-router-dom";

// layouts
import MainLayout from "./layouts/MainLayout";
import Blog from "./pages/Blog";

// Pages

function App() {
  const routes = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      errorElement: <h1>Error Page</h1>,
      children: [
        {
          path: "/",
          element: <h1>Home</h1>,
        },
        {
          path: "/service",
          element: <h1>Service Page</h1>,
        },
        {
          path: "/blogs",
          element: <Blog/> ,
        },
        {
          path: "/blog-detail",
          element: <h1 > Blog_detail Page</h1> ,
        },
        {
          path: "/price",
          element: <h1>Price Page</h1>,
        },
        {
          path: "*",
          element: <h1>Page Not Found</h1>,
        },
      ],
    },
  ]);

  return <RouterProvider router={routes} />;
}

export default App;
