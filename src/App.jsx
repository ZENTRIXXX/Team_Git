import "./App.css";

// rrd
import { createBrowserRouter, RouterProvider } from "react-router-dom";

// layouts
import MainLayout from "./layouts/MainLayout";
import Price from "./pages/Price/Price";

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
          element: <h1>Blogs Page</h1> ,
        },
        {
          path: "/blog-detail",
          element: <h1 > Blog_detail Page</h1> ,
        },
        {
          path: "/price",
          element: <Price/>,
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
