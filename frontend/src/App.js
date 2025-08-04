import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "./components/ui/toaster";
import Navbar from "./components/Layout/Navbar";
import Footer from "./components/Layout/Footer";

// Pages
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import CatalogPage from "./pages/CatalogPage";
import ItemDetailPage from "./pages/ItemDetailPage";
import DashboardAdminPage from "./pages/dashboard/DashboardAdminPage";
import DashboardLocadorPage from "./pages/dashboard/DashboardLocadorPage";
import DashboardLocatarioPage from "./pages/dashboard/DashboardLocatarioPage";
import ProfilePage from "./pages/ProfilePage";
import SettingsPage from "./pages/SettingsPage";

// Protected Route Component
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/catalog" element={<CatalogPage />} />
              <Route path="/item/:id" element={<ItemDetailPage />} />
              
              {/* Protected Routes */}
              <Route path="/dashboard/admin" element={
                <ProtectedRoute allowedTypes={['admin']}>
                  <DashboardAdminPage />
                </ProtectedRoute>
              } />
              <Route path="/dashboard/locador" element={
                <ProtectedRoute allowedTypes={['locador', 'admin']}>
                  <DashboardLocadorPage />
                </ProtectedRoute>
              } />
              <Route path="/dashboard/locatario" element={
                <ProtectedRoute allowedTypes={['locatario', 'admin']}>
                  <DashboardLocatarioPage />
                </ProtectedRoute>
              } />
              <Route path="/profile" element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              } />
              <Route path="/settings" element={
                <ProtectedRoute>
                  <SettingsPage />
                </ProtectedRoute>
              } />
            </Routes>
          </main>
          <Footer />
        </div>
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;