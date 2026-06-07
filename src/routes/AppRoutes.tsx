import {
    createBrowserRouter,
} from "react-router-dom";

import LoginPage from "../features/auth/pages/LoginPage";

import ProtectedRoute from "./ProtectedRoute";
import DashboardPage from "../features/dashboard/pages/DashboardPage";
import CreateTestPage from "../features/tests/pages/CreateTestPage";
import AddQuestionsPage from "../features/questions/pages/AddQuestionsPage";
import PreviewPublishPage from "../features/preview/pages/PreviewPublichPage";
import EditTestPage from "../features/tests/pages/EditTestPage";
import DashboardLayout from "../layouts/DashboardLayout";


export const router =
    createBrowserRouter([
        {
            path: "/login",
            element: <LoginPage />,
        },

        {
            element: <ProtectedRoute />,
            children: [
                {
                    element: <DashboardLayout />,
                    children: [
                        {
                            path: "/dashboard",
                            element: <DashboardPage />,
                        },
                        {
                            path: "/tests/create",
                            element: <CreateTestPage />,
                        },
                        {
                            path: "/tests/:id/edit",
                            element: <EditTestPage />,
                        },
                        {
                            path: "/tests/:id/questions",
                            element: <AddQuestionsPage />,
                        },
                        {
                            path: "/tests/:id/preview",
                            element: <PreviewPublishPage />,
                        },
                    ],
                },
            ],
        },

        {
            path: "*",
            element: <LoginPage />,
        },
    ]);