import { createBrowserRouter } from "react-router";
import Register from "../features/auth/pages/Register";
import Login from "../features/auth/pages/Login";
import Protected from "../shared/components/Protected";
import Home from "../features/interview/pages/Home";
import SingleInterviewReport from "../features/interview/pages/SingleInterviewReport";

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
        path: "/interview-report/:id",
        element: <Protected>
            <SingleInterviewReport />
        </Protected>
    }
])

export default router