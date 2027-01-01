import { Navigate, Route, Routes } from "react-router-dom";

import { AppLayout } from "./components/layout/AppLayout";
import { CreateProfilePage } from "./pages/CreateProfilePage";
import { LoginPage } from "./pages/LoginPage";
import { OpportunitiesPage } from "./pages/OpportunitiesPage";
import { OpportunityDetailsPage } from "./pages/OpportunityDetailsPage";
import { ProfilePage } from "./pages/ProfilePage";

import { AuthProvider } from "./Auth";
import { useAuth } from "./useAuth";
import "./App.css";
import "./opportunities.css";

export default function App() {
    return <AuthProvider><AppRoutes /></AuthProvider>;
}

function AppRoutes() {
    const { user } = useAuth();
    return (
        <Routes>
            <Route path="/login" element={user ? <Navigate to="/profile" replace /> : <LoginPage />} />

            <Route
                path="/create-profile"
                element={user ? <Navigate to="/profile" replace /> : <CreateProfilePage />}
            />

            <Route element={<AppLayout />}>
                <Route
                    path="/opportunities"
                    element={<OpportunitiesPage />}
                />

                <Route
                    path="/opportunities/:opportunityId"
                    element={<OpportunityDetailsPage />}
                />

                <Route
                    path="/profile"
                    element={user ? <ProfilePage /> : <Navigate to="/login" replace />}
                />
            </Route>

            <Route
                path="/"
                element={<Navigate to="/opportunities" replace />}
            />

            <Route
                path="*"
                element={<Navigate to="/opportunities" replace />}
            />
        </Routes>
    );
}
