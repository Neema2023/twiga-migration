
import { Provider } from "react-redux";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import { store } from "./app/store";
import "./app/persistence";

import useThemeEffect from "./hooks/useThemeEffect";

import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";


import DashboardPage from "./pages/DashboardPage";
import TasksPage from "./pages/TasksPage";
import SubjectsPage from "./pages/SubjectsPage";
import TimerPage from "./pages/TimerPage";
import ProgressPage from "./pages/ProgressPage";

function AppContent() {
  useThemeEffect();

  return (
    <BrowserRouter>
      <Routes>
       

        {/* Protected pages */}
        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route
              path="/dashboard"
              element={<DashboardPage />}
            />

            <Route
              path="/tasks"
              element={<TasksPage />}
            />

            <Route
              path="/subjects"
              element={<SubjectsPage />}
            />

            <Route
              path="/timer"
              element={<TimerPage />}
            />

            <Route
              path="/progress"
              element={<ProgressPage />}
            />
          </Route>
        </Route>

        {/* Default route */}
        <Route
          path="/"
          element={<Navigate to="/dashboard" replace />}
        />

        {/* Unknown routes */}
        <Route
          path="*"
          element={<Navigate to="/dashboard" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}
