import { Routes, Route, Navigate } from "react-router-dom";
import { LoginPage } from "./pages/Login";
import { RegisterPage } from "./pages/Register";
import { DashboardPage } from "./pages/Dashboard";
import { CreatePetPage } from "./pages/CreatePet";
import { EditPetPage } from "./pages/EditPet";
import { PrivateRoute } from "./components/PrivateRoute";
import { Header } from "./components/Header";     
import { Footer } from "./components/Footer";

function App() {
  return (
    <div className="app-container">
      <Header />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />

          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <DashboardPage />
              </PrivateRoute>
            }
          />

          <Route
            path="/dashboard/create"
            element={
              <PrivateRoute>
                <CreatePetPage />
              </PrivateRoute>
            }
          />

          <Route
            path="/dashboard/edit/:id"
            element={
              <PrivateRoute>
                <EditPetPage />
              </PrivateRoute>
            }
          />

        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;