import { Navigate, Route, Routes } from "react-router-dom";

import { AppLayout } from "./components/layout/AppLayout";
import { CreateProfilePage } from "./pages/CreateProfilePage";
import { LoginPage } from "./pages/LoginPage";
import { OpportunitiesPage } from "./pages/OpportunitiesPage";
import { OpportunityDetailsPage } from "./pages/OpportunityDetailsPage";
import { ProfilePage } from "./pages/ProfilePage";

import "./App.css";
import "./opportunities.css";

export default function App() {
    return (
        <Routes>
            <Route path="/login" element={<LoginPage />} />

            <Route
                path="/create-profile"
                element={<CreateProfilePage />}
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
                    element={<ProfilePage />}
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
