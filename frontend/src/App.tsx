import { Outlet, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.tsx";
import ProtectedRoute from "./components/ProtectedRoute.tsx";
import HelpPage from "./pages/HelpPage.tsx";
import LeadsPage from "./pages/LeadsPage.tsx";
import LoginPage from "./pages/LoginPage.tsx";
import MapPage from "./pages/MapPage.tsx";
import NotFoundPage from "./pages/NotFoundPage.tsx";
import ScanPage from "./pages/ScanPage.tsx";
import ScanResultPage from "./pages/ScanResultPage.tsx";
import ScanReviewPage from "./pages/ScanReviewPage.tsx";
import UsersPage from "./pages/UsersPage.tsx";

// Estructura común de las pantallas privadas: barra de navegación y contenido
function Layout() {
  return (
    <div className="app">
      <Navbar />
      <main id="content" className="app__main">
        <Outlet />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      {/* Todo lo de dentro exige sesión iniciada */}
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/" element={<MapPage />} />
          {/* Escanear en 3 pasos: dominio, revisión y resultado */}
          <Route path="/scan" element={<ScanPage />} />
          <Route path="/review/:domain" element={<ScanReviewPage />} />
          <Route path="/result/:domain" element={<ScanResultPage />} />
          <Route path="/leads" element={<LeadsPage />} />
          <Route path="/help" element={<HelpPage />} />

          {/* Solo administradores */}
          <Route element={<ProtectedRoute adminOnly />}>
            <Route path="/users" element={<UsersPage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
