import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AppLayout } from './component/layout/AppLayout';
import { Home } from './pages/Home';
import { Organisation } from './pages/Organisation';
import { Publications } from './pages/Publications';

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children:[
      {
        path: "/",
        element: <Home />
      },
      {
        path: "organisation",
        element: <Organisation />
      },
      {
        path: "publications",
        element: <Publications />
      },
    ]
  }
]);

const App = () => {
  return <RouterProvider router={router}></RouterProvider>
}

export default App;