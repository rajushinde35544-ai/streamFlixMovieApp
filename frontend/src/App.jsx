// src/App.jsx
// Defines every page route in our app.

import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AddMovie from "./pages/AddMovie";
import EditMovie from "./pages/EditMovie";
import MyCollection from "./pages/MyCollection";
import MovieDetails from "./pages/MovieDetails";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Public routes - anyone can view these, even without logging in */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/movie/:id" element={<MovieDetails />} />

        {/* Private routes - only logged-in users can access */}
        <Route
          path="/my-collection"
          element={
            <ProtectedRoute>
              <MyCollection />
            </ProtectedRoute>
          }
        />
        <Route
          path="/add-movie"
          element={
            <ProtectedRoute>
              <AddMovie />
            </ProtectedRoute>
          }
        />
        <Route
          path="/edit-movie/:id"
          element={
            <ProtectedRoute>
              <EditMovie />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<h2 className="page-container">404 — Page Not Found</h2>} />
      </Routes>
    </>
  );
}

export default App;
