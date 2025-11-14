import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Addcoffee from './Components/Addcoffee.jsx';
import UpdatedCoffee from './Components/UpdatedCoffee.jsx';
import Root from './Root.jsx';
import Authprovider from './Components/Authprovider.jsx';
import Signin from './Components/Signin.jsx';
import Register from './Components/Register.jsx';
import Customer from './Components/Customer.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    loader: () => fetch('http://localhost:5000/items'),
    element:<Root></Root>
  },
  {
    path: '/addCoffee',
    element: <Addcoffee></Addcoffee>,

  }, {
    path: 'updatedCoffee/:id',
    element: <UpdatedCoffee></UpdatedCoffee>,
    loader: ({ params }) => fetch(`http://localhost:5000/items/${params.id}`)
  },{
    path:'signin',
    element:<Signin></Signin>
  },{
    path:'/register',
    element:<Register></Register>
  },{
    path:'/customer',
    element:<Customer></Customer>,
    loader:()=> fetch('http://localhost:5000/users')
  }
]);
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Authprovider>
      <RouterProvider router={router} />  
    </Authprovider>
  
  </StrictMode>,
)
