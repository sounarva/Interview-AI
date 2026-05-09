import { createBrowserRouter } from "react-router";
import Register from "../features/auth/pages/Register";
import Login from "../features/auth/pages/Login";
import Protected from "../shared/components/Protected";
import Home from "../features/interview/pages/Home";
import SingleInterviewReport from "../features/interview/pages/SingleInterviewReport";
import Dashboard from "../features/interview/pages/Dashboard";

const router = createBrowserRouter([
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/register",
        element: <Register />
    },
    {
        path: "/",
        element: <Protected>
            <Home />
        </Protected>
    },
    {
        path: "/dashboard",
        element: <Protected>
            <Dashboard />
        </Protected>
    },
    {
        path: "/interview-report/:id",
        element: <Protected>
            <SingleInterviewReport />
        </Protected>
    }
])

export default router