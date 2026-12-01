import { createBrowserRouter, Navigate } from "react-router-dom";

import { AppLayout } from "@/components/layouts/app-layout";
import { AuthLayout } from "@/components/layouts/auth-layout";
import { GuestRoute, ProtectedRoute } from "@/components/shared/route-guards";

import { LoginPage } from "@/pages/auth/LoginPage";
import { RegisterPage } from "@/pages/auth/RegisterPage";
import { DashboardPage } from "@/pages/dashboard/DashboardPage";
import { PlaceholderPage } from "@/pages/shared/PlaceholderPage";

export const router = createBrowserRouter([
  {
    element: <GuestRoute />,
    children: [
      {
        path: "/",
        element: <AuthLayout />,
        children: [
          {
            index: true,
            element: <Navigate to="/login" replace />,
          },
          {
            path: "login",
            element: <LoginPage />,
          },
          {
            path: "register",
            element: <RegisterPage />,
          },
        ],
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <AppLayout />,
        children: [
          {
            path: "dashboard",
            element: <DashboardPage />,
          },
          {
            path: "study-spaces",
            element: (
              <PlaceholderPage
                title="Study Spaces"
                description="Create and organize dedicated spaces for your learning materials."
              />
            ),
          },
          {
            path: "documents",
            element: (
              <PlaceholderPage
                title="Documents"
                description="Manage and explore the documents you've uploaded to HoiStudy."
              />
            ),
          },
          {
            path: "assistant",
            element: (
              <PlaceholderPage
                title="AI Assistant"
                description="Ask questions and learn from your uploaded study materials."
              />
            ),
          },
          {
            path: "settings",
            element: (
              <PlaceholderPage
                title="Settings"
                description="Manage your account and application preferences."
              />
            ),
          },
        ],
      },
    ],
  },
]);
