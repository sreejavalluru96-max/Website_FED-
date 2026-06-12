import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import ProductsPage from "./pages/ProductsPage";
import AppointmentPage from "./pages/AppointmentPage";

import ProductDetails from "./components/ProductDetails";
import Treatments from "./components/Treatments";
import Contact from "./components/Contact";
import Login from "./components/Login";

import ProtectedRoute from "./components/ProtectedRoute";
import ErrorBoundary from "./components/ErrorBoundary";

function App() {
  return (
    <ErrorBoundary>
      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/products"
          element={<ProductsPage />}
        />

        <Route
          path="/products/:id"
          element={
            <ProtectedRoute>
              <ProductDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/appointment"
          element={<AppointmentPage />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/treatments"
          element={<Treatments />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

      </Routes>
    </ErrorBoundary>
  );
}

export default App;