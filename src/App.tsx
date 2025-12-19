import './App.css'
import 'bootstrap/dist/css/bootstrap.css'
import UserComponent from './controller/UserComponent'
import MenuComponent from './layout/MenuComponent'
import { BrowserRouter, Route, Routes, Outlet } from 'react-router-dom'
import DashboardComponent from './layout/DashboardComponent'
import FooterComponent from './layout/FooterComponent'
import ToolsComponent from './controller/ToolsComponent'
import PlayerComponent from './controller/PlayerComponent'
import CampaignComponent from './controller/CampaignComponent'
import LoginComponent from './controller/LoginComponent'
import { ProtectedRoute } from './guard/ProtectedRoute'
import { Toaster } from "sonner";
import TableComponent from './controller/TableComponent'

function PublicLayout() {
  return (
    <main>
      <Outlet />
    </main>
  );
}

function PrivateLayout() {
  return (
    <>
      <MenuComponent />
      <main className="app-content container">
        <Outlet />
      </main>
      <FooterComponent />
    </>
  );
}


function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="bottom-right"
        richColors
        closeButton
      />
      <Routes>
        {/* Rotas públicas */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LoginComponent />} />
          <Route path="/login" element={<LoginComponent />} />
        </Route>

        {/* Rotas protegidas */}
        <Route element={<ProtectedRoute />}>
          <Route element={<PrivateLayout />}>
            <Route path="/dashboard" element={<DashboardComponent />} />
            <Route path="/acesso-mesa/:campaignId" element={<TableComponent />} />
            <Route path="/cadastro-campanha" element={<CampaignComponent />} />
            <Route path="/usuarios" element={<UserComponent />} />
            <Route path="/cadastro-ferramentas" element={<ToolsComponent />} />
            <Route path="/lista-players" element={<PlayerComponent />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
