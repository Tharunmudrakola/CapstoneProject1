import { createBrowserRouter, RouterProvider } from "react-router-dom"

import RootLayout from "./components/RootLayout"
import Home from "./components/Home"
import Register from "./components/Register"
import Login from "./components/Login"

import UserDashboard from "./components/UserDashboard"
import AuthorDashboard from "./components/AuthorDashboard"
import AdminDashboard from "./components/AdminDashboard"
import {Toaster} from "react-hot-toast"

function App() {

  const routerObj = createBrowserRouter([
    {
      path: "/",
      element: <RootLayout />,
      children: [

        {
          path: "",
          element: <Home />
        },

        {
          path: "register",
          element: <Register />
        },

        {
          path: "login",
          element: <Login />
        },

        // DASHBOARD ROUTES

        {
          path: "user-profile",
          element: <UserDashboard />
        },

        {
          path: "author-profile",
          element: <AuthorDashboard />
        },

        {
          path: "admin-profile",
          element: <AdminDashboard />
        }

      ]
    }
  ])

  return(
    <>
      <Toaster position="top-center" reverseOrder={false}/>
      <RouterProvider router={routerObj} />
    </>
  )
}

export default App