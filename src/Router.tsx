import { createBrowserRouter, Navigate } from "react-router-dom";

import { AppLayout } from "@/components/layouts/app-layout";
import { DashboardPage } from "./pages/dashboard/DashboardPage";
import { PlaceholderPage } from "./pages/shared/PlaceholderPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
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
]);
