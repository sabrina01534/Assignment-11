import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import Root from './Components/Layout/Root.jsx'

const router=createBrowserRouter([
  {
    path:'/',
    Component:Root,
    children:[
      {
        index:true,
        path:'/'
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
