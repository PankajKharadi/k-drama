import {createBrowserRouter, NavLink, RouterProvider} from "react-router-dom";
import { Home } from "./pages/Home.jsx";
import { AppLayout } from "./pages/AppLayout.jsx";
import { DramaApi } from "./pages/k-drama";
import { Contact } from "./pages/Contact";
import { TrendingDrama } from "./pages/TrendingDrama";
import { DramaDetail } from "./pages/DramaDetail";
import { Actors } from "./pages/Actor";
import { ActorDetails } from "./pages/ActorDetail";
export const App = () =>{
 
  
  const router = createBrowserRouter([
    {
      path:"/",
      element: <AppLayout />,
      children : [
        {
          path:"/",
          element:<Home />
        },
        {
          path:"contact",
          element:<Contact />,
         
        },
        {
          path:"k-drama",
          element:<DramaApi />
        },
        {
          path:"trending-drama",
          element:<TrendingDrama />
        },
        {
          path:"k-drama/:id",
          element:<DramaDetail />
        },
        {
          path:"actor",
          element:<Actors />
         },
         {
          path:"actor/:id",
          element:<ActorDetails />
         }
      ],
    }

  
  ]);

  return <RouterProvider router={router} />
}