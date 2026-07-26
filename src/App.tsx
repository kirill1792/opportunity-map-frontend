import { BrowserRouter, Route, Routes } from "react-router-dom";

import "./App.css";
import "./opportunities.css";
import { CreateProfilePage } from "./pages/CreateProfilePage";
import { LoginPage } from "./pages/LoginPage";
import { OpportunitiesPage } from "./pages/OpportunitiesPage";
import { OpportunityDetailsPage } from "./pages/OpportunityDetailsPage";
import { ProfilePage } from "./pages/ProfilePage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/profile/new" element={<CreateProfilePage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/opportunities" element={<OpportunitiesPage />} />
        <Route
          path="/opportunities/:opportunityId"
          element={<OpportunityDetailsPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
