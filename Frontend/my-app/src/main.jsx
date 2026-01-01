import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { UserProvider } from "../utils/UserContext";
import Header from "./Components/Header";
import Home from "./Components/Home";
import SignIn from "./Components/Signin";
import Reset from "./Components/reset";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Register from "./Components/Register";
import { AuthProvider } from "../utils/AuthContext";
import Dashboard from "./Components/Dashboard";
import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../utils/AuthContext";
import Task from "./Components/Task";
const AppLayout = () => {
  return (
    <div>
      <Header />
       <Outlet />
    </div>
  );
};
const ProtectedRoute=()=>{
  const { isLoggedIn } = useContext(AuthContext);
  return isLoggedIn ? <Outlet /> : <Navigate to="/signin" />;
}
// Router setup
const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "/register", element: <Register /> },
      { path: "/signin", element: <SignIn /> },
      { path: "/resetpassword", element: <Reset /> },
      {
        path:"/dashboard",
        element:<ProtectedRoute/>,
        children:[
          {
            index:true,
            element:<Dashboard/>
          },
          {
            path:"task",
            element:<Task/>
          }
        ]
      }
    ],
  },
]);

// Render app
const root = createRoot(document.getElementById("root"));
root.render(
  <StrictMode>
    <AuthProvider>
      <UserProvider>
        <RouterProvider router={router} />
      </UserProvider>
    </AuthProvider>
  </StrictMode>
);